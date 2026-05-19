import { Link } from 'react-router-dom'
import { useAuth } from '../../lib/AuthContext'

export default function Header() {
  const { user, logout } = useAuth()

  return (
    <header style={{
      borderBottom: '1px solid rgba(245,158,11,0.08)',
      padding: '14px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      background: 'rgba(12,8,24,0.75)',
      backdropFilter: 'blur(20px) saturate(180%)',
      WebkitBackdropFilter: 'blur(20px) saturate(180%)',
      position: 'sticky',
      top: 0,
      zIndex: 10,
    }}>
      <Link to="/app" style={{
        fontSize: 18,
        fontWeight: 800,
        letterSpacing: '-0.02em',
        textDecoration: 'none',
        background: 'linear-gradient(135deg, #F59E0B, #FCD34D)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
      }}>
        Adcode.me
      </Link>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <span style={{ fontSize: 13, color: '#94A3B8' }}>{user?.email}</span>
        <button
          onClick={logout}
          style={{
            fontSize: 13,
            color: '#64748B',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontFamily: 'inherit',
            transition: 'color 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.color = '#E2E8F0'}
          onMouseLeave={e => e.currentTarget.style.color = '#64748B'}
        >
          Sair
        </button>
      </div>
    </header>
  )
}
