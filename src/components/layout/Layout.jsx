import { Outlet } from 'react-router-dom'
import Header from './Header'
import Sidebar from './Sidebar'

export default function Layout() {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#0C0818',
      color: '#E2E8F0',
      display: 'flex',
      fontFamily: "'Inter', -apple-system, sans-serif",
    }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <Header />
        <main style={{ flex: 1, padding: '24px 32px', overflow: 'auto' }}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
