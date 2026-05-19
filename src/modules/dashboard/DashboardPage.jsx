import { useState, useEffect } from 'react'
import { useAuth } from '../../lib/AuthContext'

export default function DashboardPage() {
  const { user } = useAuth()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setData({
        totalProducts: 3,
        avgScore: 0.52,
        installedTags: 1,
        products: [
          { id: '1', name: 'Cafeteira Italiana 300ml', url: 'https://exemplo.com/cafeteira', score: 0.62, tagStatus: 'verified', channel: 'Site próprio' },
          { id: '2', name: 'Moedor de Café Elétrico', url: 'https://exemplo.com/moedor', score: 0.45, tagStatus: 'generated', channel: 'Site próprio' },
          { id: '3', name: 'Kit Filtro Permanente', url: 'https://exemplo.com/kit', score: 0.38, tagStatus: 'not_installed', channel: 'Mercado Livre' },
        ],
      })
      setLoading(false)
    }, 800)
    return () => clearTimeout(timer)
  }, [])

  const scoreColor = (v) => v >= 0.7 ? '#34D399' : v >= 0.4 ? '#FBBF24' : '#FB7185'

  const tagBadge = (status) => {
    switch (status) {
      case 'verified': return { bg: 'rgba(52,211,153,0.1)', border: 'rgba(52,211,153,0.2)', color: '#34D399', text: '✅ Ativa' }
      case 'generated': return { bg: 'rgba(251,191,36,0.1)', border: 'rgba(251,191,36,0.2)', color: '#FBBF24', text: '⚡ Gerada' }
      default: return { bg: 'rgba(255,255,255,0.03)', border: 'rgba(255,255,255,0.05)', color: '#94A3B8', text: '⏳ Pendente' }
    }
  }

  const kpiCard = {
    background: 'rgba(20,15,40,0.5)',
    border: '1px solid rgba(245,158,11,0.08)',
    borderRadius: 14,
    padding: 20,
  }

  if (loading) return <div style={{ color: '#94A3B8', padding: 32, fontFamily: "'Inter', -apple-system, sans-serif" }}>Carregando dashboard...</div>
  if (!data) return null

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, sans-serif" }}>
      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 32 }}>
        <div style={kpiCard}>
          <p style={{ color: '#94A3B8', fontSize: 12, marginBottom: 4 }}>Produtos Monitorados</p>
          <p style={{ fontSize: 32, fontWeight: 900, color: '#E2E8F0' }}>{data.totalProducts}</p>
        </div>
        <div style={kpiCard}>
          <p style={{ color: '#94A3B8', fontSize: 12, marginBottom: 4 }}>Score Médio</p>
          <p style={{ fontSize: 32, fontWeight: 900, color: scoreColor(data.avgScore) }}>
            {(data.avgScore * 100).toFixed(0)}
          </p>
        </div>
        <div style={kpiCard}>
          <p style={{ color: '#94A3B8', fontSize: 12, marginBottom: 4 }}>Tags Ativas</p>
          <p style={{ fontSize: 32, fontWeight: 900, color: '#F59E0B' }}>
            {data.installedTags}/{data.totalProducts}
          </p>
        </div>
      </div>

      {/* Produtos */}
      <div style={{
        background: 'rgba(20,15,40,0.5)',
        border: '1px solid rgba(245,158,11,0.08)',
        borderRadius: 14,
        overflow: 'hidden',
      }}>
        <div style={{
          padding: '16px 20px',
          borderBottom: '1px solid rgba(245,158,11,0.06)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <h2 style={{ fontSize: 15, fontWeight: 600, color: '#E2E8F0' }}>Seus Produtos</h2>
          <button style={{
            background: 'none', border: 'none',
            color: '#F59E0B', fontSize: 13, fontWeight: 500,
            cursor: 'pointer', fontFamily: 'inherit',
          }}>
            + Adicionar
          </button>
        </div>
        <div>
          {data.products.map(p => {
            const badge = tagBadge(p.tagStatus)
            return (
              <div key={p.id} style={{
                padding: '14px 20px',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                borderBottom: '1px solid rgba(245,158,11,0.04)',
                transition: 'background 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.015)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontWeight: 500, fontSize: 14, color: '#E2E8F0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {p.name}
                  </p>
                  <p style={{ fontSize: 11, color: '#64748B', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {p.url}
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginLeft: 16 }}>
                  <span style={{
                    fontSize: 10, fontWeight: 600,
                    padding: '3px 10px', borderRadius: 99,
                    background: badge.bg, border: `1px solid ${badge.border}`,
                    color: badge.color,
                    whiteSpace: 'nowrap',
                  }}>
                    {badge.text}
                  </span>
                  <span style={{
                    fontFamily: 'monospace', fontSize: 14, fontWeight: 700,
                    color: scoreColor(p.score),
                  }}>
                    {(p.score * 100).toFixed(0)}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
