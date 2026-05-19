import { NavLink } from 'react-router-dom'

const links = [
  { to: '/app', label: '📊 Dashboard', end: true },
  { to: '/app/setup', label: '🏷️ Setup' },
  { to: '/app/admin', label: '⚙️ Admin' },
]

const baseStyle = {
  display: 'block',
  padding: '8px 14px',
  borderRadius: 10,
  fontSize: 13,
  textDecoration: 'none',
  transition: 'all 0.2s',
}

const activeStyle = {
  ...baseStyle,
  background: 'rgba(245,158,11,0.08)',
  color: '#F59E0B',
  fontWeight: 600,
}

const inactiveStyle = {
  ...baseStyle,
  color: '#94A3B8',
}

export default function Sidebar() {
  return (
    <aside style={{
      width: 220,
      borderRight: '1px solid rgba(245,158,11,0.06)',
      background: 'rgba(15,10,30,0.5)',
      flexShrink: 0,
      display: 'none',
    }}
      className="md:block"
    >
      <nav style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 4 }}>
        {links.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            style={({ isActive }) => isActive ? activeStyle : inactiveStyle}
            onMouseEnter={e => {
              if (!e.currentTarget.className?.includes('active')) {
                e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
                e.currentTarget.style.color = '#E2E8F0'
              }
            }}
            onMouseLeave={e => {
              if (!e.currentTarget.className?.includes('active')) {
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.color = '#94A3B8'
              }
            }}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
