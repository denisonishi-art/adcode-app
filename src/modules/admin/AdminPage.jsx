export default function AdminPage() {
  const card = {
    background: 'rgba(20,15,40,0.5)',
    border: '1px solid rgba(245,158,11,0.08)',
    borderRadius: 16,
    padding: 28,
    backdropFilter: 'blur(12px)',
  }

  return (
    <div style={{ maxWidth: 640, fontFamily: "'Inter', -apple-system, sans-serif" }}>
      <h1 style={{
        fontSize: 28, fontWeight: 900, marginBottom: 6,
        letterSpacing: '-0.02em',
        background: 'linear-gradient(135deg, #F59E0B, #FCD34D)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
      }}>
        Administração
      </h1>
      <p style={{ color: '#94A3B8', marginBottom: 32, fontSize: 14 }}>
        Gerencie seu plano e faturamento.
      </p>

      <div style={{ ...card, display: 'flex', flexDirection: 'column', gap: 24 }}>
        {/* Plano atual */}
        <div>
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 8, color: '#E2E8F0' }}>Plano atual</h3>
          <span style={{
            display: 'inline-block', padding: '4px 14px',
            background: 'rgba(245,158,11,0.1)',
            border: '1px solid rgba(245,158,11,0.2)',
            borderRadius: 99,
            fontSize: 12, fontWeight: 600, color: '#F59E0B',
          }}>
            Start
          </span>
          <p style={{ color: '#94A3B8', fontSize: 12, marginTop: 6 }}>R$ 399/mês · 50 produtos</p>
        </div>

        <div style={{ borderTop: '1px solid rgba(245,158,11,0.06)', paddingTop: 24 }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 14, color: '#E2E8F0' }}>Upgrade de plano</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {[
              { name: 'Plus', price: 'R$ 997/mês', desc: '200 produtos · Atribuição por canal' },
              { name: 'Pro', price: 'R$ 1.999/mês', desc: '1.000 produtos · Agent Bidding' },
            ].map((p, i) => (
              <button key={i} style={{
                padding: 16,
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(245,158,11,0.06)',
                borderRadius: 12,
                cursor: 'pointer',
                fontFamily: 'inherit',
                textAlign: 'left',
                color: '#E2E8F0',
                transition: 'all 0.2s',
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'rgba(245,158,11,0.2)'
                  e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(245,158,11,0.06)'
                  e.currentTarget.style.background = 'rgba(255,255,255,0.02)'
                }}
              >
                <span style={{ fontWeight: 600, fontSize: 14 }}>{p.name}</span>
                <p style={{ color: '#94A3B8', fontSize: 12, marginTop: 4 }}>{p.price}</p>
                <p style={{ color: '#64748B', fontSize: 11, marginTop: 4 }}>{p.desc}</p>
              </button>
            ))}
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(245,158,11,0.06)', paddingTop: 24 }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 10, color: '#E2E8F0' }}>Acelerador de Setup</h3>
          <p style={{ fontSize: 13, color: '#94A3B8', marginBottom: 14 }}>
            Um especialista instala sua tag via GTM em 45 minutos.
          </p>
          <button style={{
            padding: '10px 20px',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(245,158,11,0.1)',
            borderRadius: 10,
            color: '#E2E8F0',
            fontSize: 13,
            cursor: 'pointer',
            fontFamily: 'inherit',
            transition: 'all 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(245,158,11,0.25)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(245,158,11,0.1)'}
          >
            Contratar — R$ 1.500
          </button>
        </div>

        <div style={{ borderTop: '1px solid rgba(245,158,11,0.06)', paddingTop: 24 }}>
          <button style={{
            background: 'none', border: 'none',
            color: '#FB7185', fontSize: 13,
            cursor: 'pointer', fontFamily: 'inherit',
          }}
            onMouseEnter={e => e.currentTarget.style.color = '#F87171'}
            onMouseLeave={e => e.currentTarget.style.color = '#FB7185'}
          >
            Cancelar plano
          </button>
        </div>
      </div>
    </div>
  )
}
