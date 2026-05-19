import { useState } from 'react'

const cardStyle = {
  background: 'rgba(20,15,40,0.5)',
  border: '1px solid rgba(245,158,11,0.08)',
  borderRadius: 16,
  padding: 28,
  backdropFilter: 'blur(12px)',
}

const btnStyle = {
  padding: '10px 20px',
  background: '#F59E0B',
  color: '#0C0818',
  border: 'none',
  borderRadius: 10,
  fontSize: 13,
  fontWeight: 700,
  cursor: 'pointer',
  fontFamily: 'inherit',
  boxShadow: '0 0 20px rgba(245,158,11,0.2)',
  transition: 'all 0.2s',
}

const btnGhostStyle = {
  ...btnStyle,
  background: 'rgba(255,255,255,0.04)',
  color: '#94A3B8',
  boxShadow: 'none',
}

export default function SetupPage() {
  const [step, setStep] = useState(1)
  const [tagCopied, setTagCopied] = useState(false)

  const sampleTag = `<script async src="https://cdn.adcode.io/tag.js"
        data-product-id="cafeteira-italiana-300ml">
</script>`

  return (
    <div style={{ maxWidth: 640, fontFamily: "'Inter', -apple-system, sans-serif" }}>
      <h1 style={{
        fontSize: 28, fontWeight: 900, marginBottom: 6,
        letterSpacing: '-0.02em',
        background: 'linear-gradient(135deg, #F59E0B, #FCD34D)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
      }}>
        Setup da Tag Adcode.me
      </h1>
      <p style={{ color: '#94A3B8', marginBottom: 32, fontSize: 14 }}>
        Instale a tag no seu site e torne seus produtos legíveis para agentes de IA.
      </p>

      {/* Steps indicator */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 32 }}>
        {[1, 2, 3].map(s => (
          <div key={s} style={{
            flex: 1, height: 3, borderRadius: 99,
            background: s <= step ? '#F59E0B' : 'rgba(255,255,255,0.06)',
            transition: 'background 0.3s',
          }} />
        ))}
      </div>

      {step === 1 && (
        <div style={cardStyle}>
          <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>1. Copie a tag</h2>
          <p style={{ fontSize: 13, color: '#94A3B8', marginBottom: 20 }}>
            Este snippet JavaScript torna seu produto legível para ChatGPT, Gemini, Perplexity e outros agentes de IA.
          </p>
          <div style={{
            background: 'rgba(10,5,20,0.8)',
            border: '1px solid rgba(245,158,11,0.1)',
            borderRadius: 12,
            padding: 16,
            marginBottom: 16,
            overflowX: 'auto',
          }}>
            <pre style={{ fontSize: 12, color: '#E2E8F0', fontFamily: 'monospace', whiteSpace: 'pre-wrap', margin: 0 }}>
              {sampleTag}
            </pre>
          </div>
          <button
            onClick={() => { navigator.clipboard.writeText(sampleTag); setTagCopied(true) }}
            style={btnStyle}
            onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 28px rgba(245,158,11,0.35)'}
            onMouseLeave={e => e.currentTarget.style.boxShadow = '0 0 20px rgba(245,158,11,0.2)'}
          >
            {tagCopied ? '✓ Copiado!' : 'Copiar tag'}
          </button>
        </div>
      )}

      {step === 2 && (
        <div style={cardStyle}>
          <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>2. Instale via Google Tag Manager</h2>
          <ol style={{ listStyle: 'decimal', paddingLeft: 20, fontSize: 13, color: '#E2E8F0', lineHeight: 2 }}>
            <li>Acesse <strong>tagmanager.google.com</strong> e abra o container do seu site</li>
            <li>Clique em <strong>Nova tag</strong> → <strong>Configuração da tag</strong></li>
            <li>Escolha <strong>HTML personalizado</strong></li>
            <li>Cole o snippet copiado no passo 1</li>
            <li>Em <strong>Acionamento</strong>, selecione <strong>All Pages</strong></li>
            <li>Salve e <strong>Publique</strong> o container</li>
          </ol>
          <div style={{
            marginTop: 24, padding: '14px 18px',
            background: 'rgba(245,158,11,0.06)',
            border: '1px solid rgba(245,158,11,0.15)',
            borderRadius: 12,
            fontSize: 13, color: '#FCD34D',
            lineHeight: 1.6,
          }}>
            ⚠️ Precisa de ajuda? Contrate o <strong>Acelerador de Setup</strong> — instalamos pra você em 45 minutos por R$ 1.500.
          </div>
        </div>
      )}

      {step === 3 && (
        <div style={cardStyle}>
          <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>3. Valide a instalação</h2>
          <p style={{ fontSize: 13, color: '#94A3B8', marginBottom: 20 }}>
            Verificamos automaticamente se a tag está ativa no seu site.
          </p>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '18px 20px',
            background: 'rgba(52,211,153,0.06)',
            border: '1px solid rgba(52,211,153,0.2)',
            borderRadius: 12,
          }}>
            <span style={{ fontSize: 24 }}>✅</span>
            <div>
              <p style={{ fontWeight: 600, color: '#34D399', fontSize: 14 }}>Tag detectada!</p>
              <p style={{ fontSize: 13, color: '#94A3B8' }}>Agentes de IA já estão lendo seu produto.</p>
            </div>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
        {step > 1 && (
          <button onClick={() => setStep(s => s - 1)} style={btnGhostStyle}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = '#E2E8F0' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.color = '#94A3B8' }}
          >
            ← Voltar
          </button>
        )}
        {step < 3 && (
          <button onClick={() => setStep(s => s + 1)} style={btnStyle}
            onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 28px rgba(245,158,11,0.35)'}
            onMouseLeave={e => e.currentTarget.style.boxShadow = '0 0 20px rgba(245,158,11,0.2)'}
          >
            Próximo →
          </button>
        )}
      </div>
    </div>
  )
}
