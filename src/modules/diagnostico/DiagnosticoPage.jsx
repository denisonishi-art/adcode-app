import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../lib/AuthContext'

/* ══════════════════════════════════════════════════════════════════════
   DESIGN SYSTEM — Liquid Light
   Accent: #F59E0B (amber) / #FCD34D (gold) / #0C0818 (cosmic bg)
   ══════════════════════════════════════════════════════════════════════ */

const C = {
  bg: '#0C0818',
  text: '#E2E8F0',
  muted: '#94A3B8',
  dim: '#64748B',
  amber: '#F59E0B',
  gold: '#FCD34D',
  violet: '#8B5CF6',
  green: '#34D399',
  yellow: '#FBBF24',
  red: '#FB7185',
  surface: 'rgba(20,15,40,0.55)',
  border: 'rgba(245,158,11,0.08)',
  borderGlow: 'rgba(245,158,11,0.18)',
  tagBg: 'rgba(245,158,11,0.06)',
}

const gradText = {
  background: `linear-gradient(135deg, ${C.amber}, ${C.gold})`,
  backgroundSize: '200% auto',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
  animation: 'grad-shift 4s ease-in-out infinite',
}

const sectionTag = {
  display: 'inline-block',
  fontSize: 10, fontWeight: 700,
  letterSpacing: '0.14em', color: C.amber,
  textTransform: 'uppercase', marginBottom: 12,
}

const h2Style = {
  fontSize: 'clamp(28px, 3.5vw, 44px)',
  fontWeight: 900, lineHeight: 1.1,
  letterSpacing: '-0.02em', marginBottom: 16,
  maxWidth: 650,
}

const subStyle = {
  fontSize: 15, color: C.muted, maxWidth: 540,
  lineHeight: 1.7, marginBottom: 52,
}

const cardBase = {
  background: C.surface,
  border: `1px solid ${C.border}`,
  borderRadius: 18,
  backdropFilter: 'blur(14px)',
  transition: 'all 0.35s',
}

/* ─── STARFIELD ─── */
function Starfield() {
  const c = useRef(null)
  useEffect(() => {
    const canvas = c.current, ctx = canvas.getContext('2d')
    let stars = [], w, h, anim
    const resize = () => { w = canvas.width = innerWidth; h = canvas.height = innerHeight }
    resize(); addEventListener('resize', resize)
    for (let i = 0; i < 140; i++) stars.push({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.3 + 0.2,
      a: Math.random() * 0.4 + 0.2,
      speed: Math.random() * 0.2 + 0.03,
    })
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      stars.forEach(s => {
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,255,255,${s.a})`; ctx.fill()
        s.a += (Math.random() - 0.5) * 0.006
        s.a = Math.max(0.1, Math.min(0.8, s.a))
        s.y -= s.speed
        if (s.y < -5) { s.y = h + 5; s.x = Math.random() * w }
      })
      anim = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(anim); removeEventListener('resize', resize) }
  }, [])
  return <canvas ref={c} style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }} />
}

/* ─── SCORE HELPERS ─── */
const sc = v => v >= 0.7 ? C.green : v >= 0.4 ? C.yellow : C.red

/* ══════════════════════════════════════════════════════════════════════ */
export default function DiagnosticoPage() {
  const { user } = useAuth()
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const diagnose = async (e) => {
    e.preventDefault()
    if (!url.trim()) return
    setLoading(true); setError(''); setResult(null)
    try {
      await new Promise(r => setTimeout(r, 1200))
      setResult({
        score: 0.42, scorePercentile: 35,
        breakdown: { d1: 0.3, d2: 0.5, d3: 0.4, d4: 0.5 },
      })
    } catch (e) { setError(e.message) }
    finally { setLoading(false) }
  }

  const inputFocus = e => { e.target.style.borderColor = C.amber; e.target.style.boxShadow = `0 0 0 4px ${C.tagBg}, 0 0 28px rgba(245,158,11,0.25)` }
  const inputBlur = e => { e.target.style.borderColor = C.border; e.target.style.boxShadow = 'none' }
  const cardHover = e => { e.currentTarget.style.borderColor = C.borderGlow; e.currentTarget.style.transform = 'translateY(-3px)' }
  const cardLeave = e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.transform = 'translateY(0)' }

  return (
    <div style={{ minHeight: '100vh', background: C.bg, color: C.text, fontFamily: "'Inter',-apple-system,sans-serif", position: 'relative' }}>
      <Starfield />
      {/* Ambient orbs */}
      <div style={{ position: 'fixed', width: 800, height: 800, borderRadius: '50%', background: C.amber, top: -300, left: -150, opacity: 0.025, filter: 'blur(180px)', pointerEvents: 'none', zIndex: 0 }} />
      <div style={{ position: 'fixed', width: 600, height: 600, borderRadius: '50%', background: C.gold, bottom: -200, right: -120, opacity: 0.03, filter: 'blur(160px)', pointerEvents: 'none', zIndex: 0 }} />
      <div style={{ position: 'fixed', width: 450, height: 450, borderRadius: '50%', background: C.violet, top: '40%', left: '55%', opacity: 0.025, filter: 'blur(150px)', pointerEvents: 'none', zIndex: 0 }} />

      {/* ═══ NAV ═══ */}
      <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, padding: '16px 48px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(12,8,24,0.7)', backdropFilter: 'blur(24px) saturate(180%)', WebkitBackdropFilter: 'blur(24px) saturate(180%)', borderBottom: `1px solid ${C.border}` }}>
        <Link to="/" style={{ fontSize: 19, fontWeight: 800, textDecoration: 'none', letterSpacing: '-0.02em', ...gradText }}>Adcode.me</Link>
        <nav style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          <a href="#shift" style={{ fontSize: 13, color: C.muted, textDecoration: 'none', fontWeight: 500 }}>O Mercado</a>
          <a href="#how" style={{ fontSize: 13, color: C.muted, textDecoration: 'none', fontWeight: 500 }}>Como Funciona</a>
          <a href="#pricing" style={{ fontSize: 13, color: C.muted, textDecoration: 'none', fontWeight: 500 }}>Preços</a>
          {user ? <Link to="/app" style={{ fontSize: 13, color: C.muted, textDecoration: 'none', fontWeight: 500 }}>Dashboard</Link>
            : <Link to="/login" style={{ fontSize: 13, color: C.muted, textDecoration: 'none', fontWeight: 500 }}>Entrar</Link>}
        </nav>
      </header>

      {/* ═══ HERO ═══ */}
      <section id="hero" style={{ position: 'relative', zIndex: 1, minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '140px 24px 80px' }}>
        {/* Rings */}
        <div style={{ position: 'relative', width: 280, height: 280, marginBottom: 48 }}>
          {[0, 30, 60].map((inset, i) => (
            <div key={i} style={{ position: 'absolute', inset, borderRadius: '50%', border: `1px solid rgba(245,158,11,0.12)`, animation: `ring-rotate ${[20, 15, 25][i]}s linear infinite`, animationDirection: i === 1 ? 'reverse' : 'normal' }}>
              <div style={{ position: 'absolute', width: 5, height: 5, borderRadius: '50%', background: C.amber, boxShadow: '0 0 14px rgba(245,158,11,0.4)',
                ...(i === 0 ? { top: 0, left: '50%', transform: 'translate(-50%,-50%)' } : i === 1 ? { top: 30, right: 0, transform: 'translate(50%,-50%)' } : { bottom: 60, left: 0, transform: 'translate(-50%,50%)' }) }} />
            </div>
          ))}
          <div style={{ position: 'absolute', inset: 85, borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,158,11,0.35) 0%, transparent 70%)', animation: 'core-pulse 3s ease-in-out infinite' }} />
        </div>

        {/* Badge */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: C.tagBg, border: `1px solid ${C.border}`, borderRadius: 99, padding: '7px 18px', fontSize: 11, fontWeight: 600, color: C.gold, letterSpacing: '0.08em', marginBottom: 28 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: C.amber, boxShadow: '0 0 8px rgba(245,158,11,0.4)', animation: 'dot-pulse 2s ease-in-out infinite' }} />
          US$ 3–5 TRI EM JOGO ATÉ 2030
        </div>

        <h1 style={{ fontSize: 'clamp(34px, 5.5vw, 68px)', fontWeight: 900, lineHeight: 1.06, letterSpacing: '-0.03em', maxWidth: 880, marginBottom: 24 }}>
          62% dos brasileiros já trocam de marca<br />
          <span style={{ ...gradText, fontSize: 'clamp(38px, 6vw, 72px)' }}>sem aprovação humana.</span>
        </h1>
        <p style={{ fontSize: 'clamp(15px, 1.6vw, 18px)', color: C.muted, maxWidth: 600, lineHeight: 1.75, marginBottom: 32, fontWeight: 400 }}>
          Quem decide a compra agora é um agente de IA — ChatGPT, Gemini, Perplexity.<br />
          Se seu produto não está nos dados que ele lê, <strong style={{ color: C.amber }}>você não existe.</strong>
        </p>

        {/* Urgency ticker */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 36, padding: '8px 18px', background: 'rgba(245,158,11,0.04)', border: '1px solid rgba(245,158,11,0.12)', borderRadius: 99, fontSize: 12, color: C.amber }}>
          <span style={{ animation: 'dot-pulse 1.5s ease-in-out infinite', width: 7, height: 7, borderRadius: '50%', background: C.amber, display: 'inline-block' }} />
          <strong>+12.400</strong> produtos já indexados. Sua categoria ainda tem vaga.
        </div>

        {/* Input */}
        <form onSubmit={diagnose} style={{ display: 'flex', gap: 10, maxWidth: 540, width: '100%', margin: '0 auto 56px' }}>
          <input type="url" value={url} onChange={e => setUrl(e.target.value)}
            placeholder="https://sualoja.com.br/produto"
            style={{ flex: 1, padding: '15px 20px', background: 'rgba(12,8,28,0.9)', border: `1px solid ${C.border}`, borderRadius: 12, fontSize: 15, color: C.text, outline: 'none', fontFamily: 'inherit', transition: 'all 0.3s' }}
            onFocus={inputFocus} onBlur={inputBlur} />
          <button type="submit" disabled={loading || !url.trim()}
            style={{ padding: '15px 30px', background: loading || !url.trim() ? '#374151' : C.amber, color: C.bg, border: 'none', borderRadius: 12, fontSize: 14, fontWeight: 700, cursor: loading || !url.trim() ? 'not-allowed' : 'pointer', letterSpacing: '-0.01em', whiteSpace: 'nowrap', fontFamily: 'inherit', boxShadow: loading || !url.trim() ? 'none' : '0 0 36px rgba(245,158,11,0.35)', transition: 'all 0.25s' }}>
            {loading ? 'Analisando...' : 'Diagnosticar grátis →'}
          </button>
        </form>
        {error && <p style={{ color: C.red, fontSize: 14, marginTop: -40, marginBottom: 32 }}>{error}</p>}

        {/* Stats strip */}
        <div style={{ display: 'flex', gap: 0, background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, overflow: 'hidden', backdropFilter: 'blur(16px)' }}>
          {[
            { v: '62%', l: 'troca de marca sem aprovação' },
            { v: '73%', l: 'querem comprar com IA' },
            { v: '2×', l: 'mais confiança que EUA e UK' },
          ].map((m, i) => (
            <div key={i} style={{ padding: '18px 36px', textAlign: 'center', borderRight: i < 2 ? `1px solid ${C.border}` : 'none' }}>
              <div style={{ fontSize: 28, fontWeight: 900, color: C.amber, letterSpacing: '-0.02em', lineHeight: 1 }}>{m.v}</div>
              <div style={{ fontSize: 10, color: C.muted, letterSpacing: '0.1em', marginTop: 6, fontWeight: 600 }}>{m.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ THE SHIFT ═══ */}
      <section id="shift" style={{ position: 'relative', zIndex: 1, padding: '80px 48px', maxWidth: 1100, margin: '0 auto' }}>
        <div style={sectionTag}>O Mercado</div>
        <h2 style={h2Style}>Três rupturas estão acontecendo <span style={gradText}>agora</span></h2>
        <p style={subStyle}>Não é futuro. É a economia agentiva reescrevendo as regras do commerce — e a maioria das marcas ainda não percebeu.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
          {[
            { title: 'Marketing', dies: 'Funil, branding, storytelling como vantagem', born: 'Otimização para ranking algorítmico. Data completeness é a nova moeda.', stat: 'US$ 600 bi em ads serão impactados', color: C.amber },
            { title: 'CRM / Lealdade', dies: 'Relacionamento emocional, pontos, "brand love"', born: 'API SLAs, integração profunda, confiabilidade dos dados.', stat: '62% trocam de marca sem pensar', color: C.gold },
            { title: 'Marca', dies: 'Herança, propósito, recall de TVC', born: 'Verificabilidade, disponibilidade, preço-por-resultado.', stat: 'O sort substitui o funnel', color: C.violet },
          ].map((r, i) => (
            <div key={i} style={{ ...cardBase, padding: '32px 26px', borderTop: `2px solid ${r.color}` }}
              onMouseEnter={cardHover} onMouseLeave={cardLeave}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', color: r.color, marginBottom: 14, textTransform: 'uppercase' }}>{r.title}</div>
              <div style={{ marginBottom: 18 }}>
                <p style={{ fontSize: 11, color: C.dim, letterSpacing: '0.06em', marginBottom: 4, textTransform: 'uppercase' }}>O que morre</p>
                <p style={{ fontSize: 14, color: C.red, lineHeight: 1.5 }}>{r.dies}</p>
              </div>
              <div style={{ marginBottom: 18, paddingTop: 18, borderTop: `1px solid ${C.border}` }}>
                <p style={{ fontSize: 11, color: C.dim, letterSpacing: '0.06em', marginBottom: 4, textTransform: 'uppercase' }}>O que nasce</p>
                <p style={{ fontSize: 14, color: C.green, lineHeight: 1.5 }}>{r.born}</p>
              </div>
              <div style={{ padding: '12px 14px', background: `${r.color}0A`, border: `1px solid ${r.color}20`, borderRadius: 10, fontSize: 16, fontWeight: 800, color: r.color, textAlign: 'center' }}>
                {r.stat}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ TWO SHOPPERS ═══ */}
      <section style={{ position: 'relative', zIndex: 1, padding: '80px 48px', maxWidth: 1100, margin: '0 auto' }}>
        <div style={sectionTag}>Os Compradores</div>
        <h2 style={h2Style}>O mesmo consumidor. <span style={gradText}>Dois perfis.</span></h2>
        <p style={subStyle}>O brasileiro já transita entre os dois modos. Sua marca alcança qual deles?</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div style={{ ...cardBase, padding: '36px 30px', borderLeft: `3px solid ${C.amber}` }}>
            <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: '0.04em', color: C.amber, marginBottom: 20, textTransform: 'uppercase' }}>🤖 Logical Agent™</div>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {['Consome JSON: preço, specs, estoque, entrega, reviews', 'API endpoint: /v2/products', 'Demanda data_completeness: 0.97', 'Decisão: match algorítmico', 'Zero lealdade emocional'].map((li, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14, color: C.text, lineHeight: 1.5 }}>
                  <span style={{ color: C.amber, fontWeight: 700, flexShrink: 0 }}>→</span> {li}
                </li>
              ))}
            </ul>
          </div>
          <div style={{ ...cardBase, padding: '36px 30px', borderLeft: `3px solid ${C.dim}`, opacity: 0.6 }}>
            <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: '0.04em', color: C.dim, marginBottom: 20, textTransform: 'uppercase' }}>📖 Story-Driven</div>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {['Consome narrativa, emoção, identidade de marca', 'Brand storytelling, advertising', 'Demanda conexão emocional', 'Decisão: afinidade + confiança', 'Lealdade existe — mas está caindo'].map((li, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14, color: C.muted, lineHeight: 1.5 }}>
                  <span style={{ color: C.dim, fontWeight: 700, flexShrink: 0 }}>→</span> {li}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ═══ WHAT ALGORITHM WEIGHTS ═══ */}
      <section style={{ position: 'relative', zIndex: 1, padding: '80px 48px', maxWidth: 1100, margin: '0 auto' }}>
        <div style={sectionTag}>A Decisão</div>
        <h2 style={{ ...h2Style, maxWidth: 700 }}>O que o algoritmo <span style={gradText}>considera</span> — e o que ele <span style={{ color: C.red }}>ignora</span></h2>
        <p style={subStyle}>O agente de IA não assiste seu comercial. Ele lê seus dados. Se não estiverem lá, você não está na decisão.</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div style={{ ...cardBase, padding: '28px', borderLeft: `3px solid ${C.green}` }}>
            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', color: C.green, marginBottom: 16, textTransform: 'uppercase' }}>✅ O Algoritmo PESA</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {['Qualidade dos dados', 'Disponibilidade', 'Preço por resultado', 'Confiabilidade de entrega', 'Taxa de devolução', 'API uptime', 'Reviews verificadas', 'GTIN / EAN'].map((t, i) => (
                <span key={i} style={{ padding: '6px 14px', background: 'rgba(52,211,153,0.06)', border: '1px solid rgba(52,211,153,0.15)', borderRadius: 99, fontSize: 12, color: C.green, fontWeight: 500 }}>{t}</span>
              ))}
            </div>
          </div>
          <div style={{ ...cardBase, padding: '28px', borderLeft: `3px solid ${C.red}` }}>
            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', color: C.red, marginBottom: 16, textTransform: 'uppercase' }}>❌ O Algoritmo IGNORA</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {['Herança / legado', 'Propósito / missão', 'Storytelling', 'Patrocínios', 'Seu último comercial', 'Brand awareness', 'Prêmios', 'Influenciadores'].map((t, i) => (
                <span key={i} style={{ padding: '6px 14px', background: 'rgba(251,113,133,0.05)', border: '1px solid rgba(251,113,133,0.12)', borderRadius: 99, fontSize: 12, color: C.muted, fontWeight: 500, textDecoration: 'line-through' }}>{t}</span>
              ))}
            </div>
          </div>
        </div>
        <div style={{ marginTop: 24, padding: '18px 24px', ...cardBase, textAlign: 'center', borderColor: C.borderGlow }}>
          <p style={{ fontSize: 16, fontWeight: 700, color: C.text }}>
            <span style={{ color: C.amber }}>O funil morreu.</span> O sort o substituiu.{' '}
            <span style={{ color: C.amber }}>A confiança migrou.</span> O sort decide.
          </p>
        </div>
      </section>

      {/* ═══ DIAGNOSIS RESULT ═══ */}
      {result && (
        <section style={{ position: 'relative', zIndex: 1, maxWidth: 720, margin: '0 auto', padding: '0 24px 80px' }}>
          <div style={{ ...cardBase, padding: 48, borderColor: C.borderGlow }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
              <h2 style={{ fontSize: 22, fontWeight: 700 }}>Seu Diagnóstico</h2>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: 52, fontWeight: 900, color: sc(result.score) }}>{(result.score * 100).toFixed(0)}</span>
                <span style={{ display: 'block', fontSize: 11, color: C.muted }}>de 100</span>
              </div>
            </div>
            <p style={{ color: C.muted, marginBottom: 32, fontSize: 15, lineHeight: 1.7 }}>
              Seu produto está no top <strong style={{ color: C.text }}>{result.scorePercentile}%</strong> da categoria.{' '}
              {result.score < 0.7 && <span style={{ color: C.amber }}>Há gaps que custam vendas para agentes de IA.</span>}
            </p>
            {[
              { k: 'd1', l: 'D1 — Qualidade dos Dados' },
              { k: 'd2', l: 'D2 — Descobribilidade' },
              { k: 'd3', l: 'D3 — Clareza Decisória' },
              { k: 'd4', l: 'D4 — Confiabilidade de Entrega' },
            ].map(d => (
              <div key={d.k} style={{ marginBottom: 18 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 5 }}>
                  <span style={{ color: C.muted }}>{d.l}</span>
                  <span style={{ fontWeight: 600, color: sc(result.breakdown[d.k]) }}>{(result.breakdown[d.k] * 100).toFixed(0)}%</span>
                </div>
                <div style={{ height: 5, background: 'rgba(255,255,255,0.04)', borderRadius: 99, overflow: 'hidden' }}>
                  <div style={{ height: '100%', borderRadius: 99, width: `${result.breakdown[d.k] * 100}%`, background: sc(result.breakdown[d.k]), transition: 'width 0.8s ease' }} />
                </div>
              </div>
            ))}
            <div style={{ marginTop: 36, padding: '28px', background: C.tagBg, border: `1px solid ${C.border}`, borderRadius: 14, textAlign: 'center' }}>
              <p style={{ color: C.text, marginBottom: 18, fontSize: 15 }}>Seu concorrente já pontuou? Provavelmente sim.</p>
              <Link to="/login" style={{ display: 'inline-block', padding: '13px 32px', background: C.amber, color: C.bg, borderRadius: 12, fontWeight: 700, fontSize: 14, textDecoration: 'none', boxShadow: '0 0 28px rgba(245,158,11,0.3)' }}>
                Começar — R$ 399/mês
              </Link>
              <p style={{ color: C.muted, fontSize: 12, marginTop: 14 }}>50 produtos • Tag inteligente • Dashboard • Cancele quando quiser</p>
            </div>
          </div>
        </section>
      )}

      {/* ═══ HOW IT WORKS ═══ */}
      <section id="how" style={{ position: 'relative', zIndex: 1, padding: '80px 48px', maxWidth: 1100, margin: '0 auto' }}>
        <div style={sectionTag}>Como Funciona</div>
        <h2 style={h2Style}>Do zero à visibilidade em <span style={gradText}>menos de 10 minutos</span></h2>
        <p style={subStyle}>Sem código complexo, sem equipe de TI. Você cola uma URL e a plataforma faz o resto.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
          {[
            { n: '01', t: 'Diagnóstico', d: 'Cole a URL do produto. Nosso engine extrai dados e calcula o Adcode.me Score — sua nota de prontidão para agentes de IA.' },
            { n: '02', t: 'Tag Inteligente', d: 'Receba um snippet de 3 linhas. Ele injeta JSON-LD canônico na página — o formato que ChatGPT, Gemini e Perplexity leem.' },
            { n: '03', t: 'Instalação', d: 'Cole no Google Tag Manager em 5 minutos. Ou contrate nosso Acelerador: um especialista instala pra você em 45 min.' },
            { n: '04', t: 'Dashboard', d: 'Share of Agent Voice, atribuição por canal (site, ML, Amazon), receita por SKU. Tudo em tempo real.' },
          ].map((s, i) => (
            <div key={i} style={{ ...cardBase, padding: '28px 22px', position: 'relative', overflow: 'hidden' }}
              onMouseEnter={cardHover} onMouseLeave={cardLeave}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, ${C.amber}, transparent)`, opacity: 0, transition: 'opacity 0.35s' }} className="step-line" />
              <div style={{ fontSize: 44, fontWeight: 900, lineHeight: 1, marginBottom: 14, ...gradText, opacity: 0.5 }}>{s.n}</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: C.text, marginBottom: 8, lineHeight: 1.3 }}>{s.t}</div>
              <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.65 }}>{s.d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ FOUR D's ═══ */}
      <section style={{ position: 'relative', zIndex: 1, padding: '80px 48px', maxWidth: 1100, margin: '0 auto' }}>
        <div style={sectionTag}>Metodologia</div>
        <h2 style={h2Style}>Os <span style={gradText}>4 D's</span> do Agentic Commerce</h2>
        <p style={subStyle}>Os 4 P's do marketing morreram para agentes de IA. O que importa agora são estas 4 dimensões.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
          {[
            { l: 'D1', n: 'Data Quality', d: 'Precisão e machine-readability dos dados do produto', w: '30%', c: C.amber },
            { l: 'D2', n: 'Discoverability', d: 'Acessibilidade via API e padrões abertos (Schema.org, JSON-LD)', w: '40%', c: C.gold },
            { l: 'D3', n: 'Decisional Clarity', d: 'Transparência da lógica de ranqueamento para agentes', w: '30%', c: C.violet },
            { l: 'D4', n: 'Delivery Reliability', d: 'Execução operacional e performance de fulfillment comprovada', w: '30%', c: C.green },
          ].map((dd, i) => (
            <div key={i} style={{ ...cardBase, padding: '26px 20px', textAlign: 'center' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = `${dd.c}40`; e.currentTarget.style.transform = 'translateY(-2px)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.transform = 'translateY(0)' }}>
              <div style={{ fontSize: 38, fontWeight: 900, lineHeight: 1, marginBottom: 8, background: `linear-gradient(135deg, ${dd.c}, ${C.gold})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{dd.l}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: C.text, marginBottom: 6 }}>{dd.n}</div>
              <div style={{ fontSize: 11, color: C.muted, lineHeight: 1.55, marginBottom: 14 }}>{dd.d}</div>
              <div style={{ paddingTop: 14, borderTop: `1px solid ${C.border}`, fontSize: 22, fontWeight: 900, color: dd.c }}>{dd.w}</div>
              <div style={{ fontSize: 9, color: C.dim, letterSpacing: '0.06em' }}>peso no score</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ EARLY MOVER ═══ */}
      <section style={{ position: 'relative', zIndex: 1, padding: '80px 48px', maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
        <div style={{ ...cardBase, padding: '44px 40px', borderColor: C.borderGlow, textAlign: 'center' }}>
          <div style={{ fontSize: 40, marginBottom: 16 }}>🥇</div>
          <h3 style={{ fontSize: 24, fontWeight: 900, marginBottom: 12, letterSpacing: '-0.02em' }}>
            O primeiro da categoria <span style={gradText}>leva 80%</span> das recomendações
          </h3>
          <p style={{ fontSize: 15, color: C.muted, maxWidth: 520, margin: '0 auto 28px', lineHeight: 1.7 }}>
            Assim como o SEO em 2000, o agentic commerce tem um efeito de rede: os primeiros produtos indexados em cada categoria capturam a maioria das recomendações dos agentes. <strong style={{ color: C.text }}>Quem chega depois compete pelo resto.</strong>
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginTop: 20 }}>
            {[
              { v: '1º', l: '80% das recomendações' },
              { v: '2º', l: '15% das recomendações' },
              { v: '3º+', l: '5% dividido entre todos' },
            ].map((r, i) => (
              <div key={i} style={{ padding: '20px 14px', background: i === 0 ? C.tagBg : 'transparent', border: i === 0 ? `1px solid ${C.borderGlow}` : `1px solid ${C.border}`, borderRadius: 14 }}>
                <div style={{ fontSize: 28, fontWeight: 900, color: i === 0 ? C.amber : C.muted, marginBottom: 6 }}>{r.v}</div>
                <div style={{ fontSize: 11, color: i === 0 ? C.text : C.muted, lineHeight: 1.4 }}>{r.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PRICING ═══ */}
      <section id="pricing" style={{ position: 'relative', zIndex: 1, padding: '80px 48px', maxWidth: 1100, margin: '0 auto' }}>
        <div style={sectionTag}>Planos</div>
        <h2 style={{ ...h2Style, textAlign: 'center', maxWidth: 'none' }}>Comece grátis. <span style={gradText}>Escale quando quiser.</span></h2>
        <p style={{ ...subStyle, textAlign: 'center', margin: '0 auto 52px' }}>Sem surpresas. Sem contrato. Cancele quando quiser.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
          {[
            { name: 'Trial', price: 'R$ 0', products: '1 URL', features: ['Diagnóstico completo', 'Score com benchmark', 'Sem cadastro'], cta: 'Começar grátis', hl: false },
            { name: 'Start', price: 'R$ 399', products: '50 produtos', features: ['Tag inteligente', 'JSON-LD canônico', 'Dashboard básico', 'Suporte por email'], cta: 'Assinar Start', hl: true },
            { name: 'Plus', price: 'R$ 997', products: '200 produtos', features: ['Atribuição por canal', 'Share of Voice', 'Relatórios semanais', 'Onboarding guiado'], cta: 'Assinar Plus', hl: false },
            { name: 'Pro', price: 'R$ 1.999', products: '1.000 produtos', features: ['Agent Bidding', 'API pública', 'White label', 'SLA prioritário'], cta: 'Falar com vendas', hl: false },
          ].map((p, i) => (
            <div key={i} style={{ ...cardBase, padding: '30px 22px', textAlign: 'center', borderColor: p.hl ? C.borderGlow : C.border, position: 'relative' }}>
              {p.hl && <div style={{ position: 'absolute', top: -1, left: -1, right: -1, height: 3, background: `linear-gradient(90deg, ${C.amber}, ${C.gold})`, borderRadius: '18px 18px 0 0' }} />}
              <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 4 }}>{p.name}</div>
              <div style={{ fontSize: 30, fontWeight: 900, color: p.hl ? C.amber : C.text, marginBottom: 2 }}>{p.price}</div>
              <div style={{ fontSize: 11, color: C.muted, marginBottom: 20 }}>por mês</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: C.amber, marginBottom: 18 }}>{p.products}</div>
              <ul style={{ listStyle: 'none', padding: 0, marginBottom: 24, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {p.features.map((f, j) => (
                  <li key={j} style={{ fontSize: 12, color: C.muted }}>✓ {f}</li>
                ))}
              </ul>
              <button style={{ width: '100%', padding: '10px 0', background: p.hl ? C.amber : 'rgba(255,255,255,0.04)', color: p.hl ? C.bg : C.text, border: p.hl ? 'none' : `1px solid ${C.border}`, borderRadius: 10, fontWeight: 700, fontSize: 13, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.2s' }}>
                {p.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ FINAL CTA ═══ */}
      <section style={{ position: 'relative', zIndex: 1, padding: '100px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: 600, margin: '0 auto', ...cardBase, padding: '52px 40px', borderColor: C.borderGlow }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', color: C.amber, marginBottom: 14, textTransform: 'uppercase' }}>
            Não espere seu concorrente chegar primeiro
          </div>
          <h3 style={{ fontSize: 28, fontWeight: 900, marginBottom: 12, letterSpacing: '-0.02em' }}>
            Amanhã um agente de IA vai<br />recomendar alguém da sua categoria.
          </h3>
          <p style={{ color: C.amber, fontSize: 20, fontWeight: 800, marginBottom: 28 }}>
            Que seja você.
          </p>
          <Link to={user ? '/app' : '/login'}
            style={{ display: 'inline-block', padding: '16px 40px', background: C.amber, color: C.bg, borderRadius: 14, fontWeight: 700, fontSize: 16, textDecoration: 'none', boxShadow: '0 0 40px rgba(245,158,11,0.35)', transition: 'all 0.25s' }}>
            {user ? 'Ir para Dashboard →' : 'Diagnosticar meu produto grátis →'}
          </Link>
          <p style={{ color: C.muted, fontSize: 12, marginTop: 18, opacity: 0.7 }}>
            Sem cadastro. Sem cartão de crédito. Resultado em 10 segundos.
          </p>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer style={{ position: 'relative', zIndex: 1, padding: '48px', borderTop: `1px solid ${C.border}`, textAlign: 'center' }}>
        <div style={{ fontSize: 16, fontWeight: 800, ...gradText, marginBottom: 8 }}>Adcode.me</div>
        <p style={{ fontSize: 12, color: C.dim }}>© 2026 Adcode.me — Agentic Commerce Platform</p>
        <div style={{ display: 'flex', gap: 20, justifyContent: 'center', marginTop: 12 }}>
          <a href="#" style={{ fontSize: 12, color: C.dim, textDecoration: 'none' }}>contato@adcode.me</a>
          <a href="#" style={{ fontSize: 12, color: C.dim, textDecoration: 'none' }}>Termos</a>
          <a href="#" style={{ fontSize: 12, color: C.dim, textDecoration: 'none' }}>Privacidade</a>
        </div>
      </footer>
    </div>
  )
}
