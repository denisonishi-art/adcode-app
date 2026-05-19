const { onRequest } = require('firebase-functions/v2/https')
const { onDocumentCreated } = require('firebase-functions/v2/firestore')
const { onCall } = require('firebase-functions/v2/https')
const { defineSecret } = require('firebase-functions/params')
const admin = require('firebase-admin')

admin.initializeApp()
const db = admin.firestore()

const stripeSecret = defineSecret('STRIPE_SECRET_KEY')

// ─── DIAGNÓSTICO GRATUITO ─────────────────────────────────────────────
exports.diagnoseProduct = onCall(async (request) => {
  const { url } = request.data
  if (!url) throw new Error('URL é obrigatória')

  // TODO: Scraper inteligente — extrair nome, preço, specs, imagens
  // TODO: Scorer — calcular Adcode.me Score (0-1) com Four D's
  // Placeholder:
  const diagnostic = {
    url,
    score: 0.42,
    scorePercentile: 35,
    breakdown: {
      d1_dataQuality: 0.3,
      d2_discoverability: 0.5,
      d3_decisionalClarity: 0.4,
      d4_deliveryReliability: 0.5,
    },
    timestamp: admin.firestore.FieldValue.serverTimestamp(),
  }

  // Salva diagnóstico anônimo
  await db.collection('diagnostics').add(diagnostic)

  return { success: true, data: diagnostic }
})

// ─── GERAR TAG ─────────────────────────────────────────────────────────
exports.generateTag = onCall(async (request) => {
  const { productId } = request.data
  if (!productId) throw new Error('productId é obrigatório')

  const productRef = db.collection('products').doc(productId)
  const product = await productRef.get()
  if (!product.exists) throw new Error('Produto não encontrado')

  const snippet = `
<!-- Adcode.me Tag — Agentic Commerce -->
<script async src="https://cdn.adcode.io/tag.js"
        data-product-id="${productId}">
</script>`.trim()

  const tagData = {
    snippet,
    cdnUrl: `https://cdn.adcode.io/tag/${productId}.js`,
    version: '1.0.0',
    updatedAt: admin.firestore.FieldValue.serverTimestamp(),
  }

  await db.collection('tags').doc(product.data().clientId).set(tagData, { merge: true })
  await productRef.update({ tagSnippet: snippet, tagStatus: 'generated' })

  return { success: true, tag: tagData }
})

// ─── VALIDAR TAG ───────────────────────────────────────────────────────
exports.validateTag = onRequest({ cors: true }, async (req, res) => {
  const url = req.query.url
  if (!url) {
    return res.status(400).json({ error: 'Parâmetro ?url= é obrigatório' })
  }

  try {
    const response = await fetch(url)
    const html = await response.text()
    const hasJsonLd = html.includes('application/ld+json')
    const hasAdcodeTag = html.includes('adcode.io/tag.js')

    const result = {
      url,
      status: hasJsonLd && hasAdcodeTag ? 'verified' : 'not_found',
      hasJsonLd,
      hasAdcodeTag,
      timestamp: new Date().toISOString(),
    }

    return res.json({ success: true, data: result })
  } catch (error) {
    return res.status(500).json({ error: error.message })
  }
})

// ─── SERVE JSON-LD CANÔNICO ────────────────────────────────────────────
exports.serveJsonLd = onRequest({ cors: true }, async (req, res) => {
  const productId = req.path.split('/').pop()
  if (!productId) {
    return res.status(400).json({ error: 'productId é obrigatório' })
  }

  const product = await db.collection('products').doc(productId).get()
  if (!product.exists) {
    return res.status(404).json({ error: 'Produto não encontrado' })
  }

  res.set('Content-Type', 'application/ld+json')
  res.set('Cache-Control', 'public, max-age=3600')
  return res.json(product.data().canonicalJsonLd || {})
})

// ─── ON USER CREATED ───────────────────────────────────────────────────
exports.onUserCreated = onDocumentCreated('clients/{clientId}', async (event) => {
  const client = event.data.data()
  const clientId = event.params.clientId

  // Cria primeiro produto demo se não existir
  const products = await db.collection('products')
    .where('clientId', '==', clientId)
    .limit(1)
    .get()

  if (products.empty) {
    await db.collection('products').add({
      clientId,
      url: client.firstProductUrl || '',
      name: 'Produto de exemplo',
      category: '',
      score: 0,
      scorePercentile: 0,
      scoreBreakdown: { d1: 0, d2: 0, d3: 0, d4: 0 },
      tagStatus: 'not_installed',
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    })
  }

  // Dispara e-mail de boas-vindas (TODO: SendGrid/Resend)
  await db.collection('emails').add({
    clientId,
    type: 'welcome',
    status: 'queued',
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
  })

  console.log(`[Adcode.me] Novo cliente onboarded: ${client.email}`)
})

// ─── STRIPE WEBHOOK ────────────────────────────────────────────────────
exports.stripeWebhook = onRequest(
  { secrets: [stripeSecret] },
  async (req, res) => {
    const stripe = require('stripe')(stripeSecret.value())
    const sig = req.headers['stripe-signature']
    const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET

    let event
    try {
      event = stripe.webhooks.constructEvent(req.rawBody, sig, endpointSecret)
    } catch (err) {
      return res.status(400).send(`Webhook Error: ${err.message}`)
    }

    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object
        const clientId = session.client_reference_id
        if (clientId) {
          await db.collection('clients').doc(clientId).update({
            plan: session.metadata?.plan || 'start',
            onboardingStatus: 'pending',
            stripeCustomerId: session.customer,
            stripeSubscriptionId: session.subscription,
          })
        }
        break
      }
      case 'customer.subscription.deleted': {
        const subscription = event.data.object
        const clients = await db.collection('clients')
          .where('stripeSubscriptionId', '==', subscription.id)
          .limit(1)
          .get()
        if (!clients.empty) {
          await clients.docs[0].ref.update({ plan: 'cancelled' })
        }
        break
      }
    }

    res.json({ received: true })
  }
)

// ─── DASHBOARD DATA ────────────────────────────────────────────────────
exports.getDashboardData = onCall(async (request) => {
  const clientId = request.auth?.uid
  if (!clientId) throw new Error('Autenticação necessária')

  const products = await db.collection('products')
    .where('clientId', '==', clientId)
    .get()

  const productList = products.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  }))

  const avgScore = productList.length > 0
    ? productList.reduce((sum, p) => sum + (p.score || 0), 0) / productList.length
    : 0

  return {
    success: true,
    data: {
      totalProducts: productList.length,
      avgScore,
      installedTags: productList.filter(p => p.tagStatus === 'verified').length,
      products: productList,
    },
  }
})
