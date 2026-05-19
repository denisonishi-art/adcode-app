import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../lib/AuthContext'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await login(email, password)
      navigate('/app')
    } catch (err) {
      setError('Email ou senha inválidos.')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = {
    width: '100%',
    padding: '10px 14px',
    background: 'rgba(15,10,30,0.8)',
    border: '1px solid rgba(245,158,11,0.1)',
    borderRadius: 10,
    fontSize: 14,
    color: '#E2E8F0',
    outline: 'none',
    fontFamily: 'inherit',
    transition: 'all 0.2s',
  }

  const focusStyle = {
    borderColor: '#F59E0B',
    boxShadow: '0 0 0 3px rgba(245,158,11,0.06), 0 0 16px rgba(245,158,11,0.15)',
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0C0818',
      color: '#E2E8F0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
      fontFamily: "'Inter', -apple-system, sans-serif",
    }}>
      <div style={{ width: '100%', maxWidth: 380 }}>
        <Link to="/" style={{
          display: 'block', textAlign: 'center',
          fontSize: 28, fontWeight: 800, marginBottom: 32,
          textDecoration: 'none',
          background: 'linear-gradient(135deg, #F59E0B, #FCD34D)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}>
          Adcode.me
        </Link>

        <form
          onSubmit={handleLogin}
          style={{
            background: 'rgba(20,15,40,0.5)',
            border: '1px solid rgba(245,158,11,0.08)',
            borderRadius: 16,
            padding: 32,
            backdropFilter: 'blur(20px)',
          }}
        >
          <h1 style={{
            fontSize: 18, fontWeight: 700, textAlign: 'center',
            marginBottom: 28,
          }}>
            Entrar
          </h1>

          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontSize: 13, color: '#94A3B8', marginBottom: 6 }}>
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              style={inputStyle}
              onFocus={e => Object.assign(e.target.style, focusStyle)}
              onBlur={e => { e.target.style.borderColor = 'rgba(245,158,11,0.1)'; e.target.style.boxShadow = 'none' }}
              required
            />
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={{ display: 'block', fontSize: 13, color: '#94A3B8', marginBottom: 6 }}>
              Senha
            </label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              style={inputStyle}
              onFocus={e => Object.assign(e.target.style, focusStyle)}
              onBlur={e => { e.target.style.borderColor = 'rgba(245,158,11,0.1)'; e.target.style.boxShadow = 'none' }}
              required
            />
          </div>

          {error && <p style={{ color: '#FB7185', fontSize: 13, marginBottom: 16 }}>{error}</p>}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '12px 0',
              background: loading ? '#374151' : '#F59E0B',
              color: '#0C0818',
              border: 'none',
              borderRadius: 10,
              fontSize: 15,
              fontWeight: 700,
              cursor: loading ? 'not-allowed' : 'pointer',
              fontFamily: 'inherit',
              boxShadow: loading ? 'none' : '0 0 24px rgba(245,158,11,0.25)',
              transition: 'all 0.2s',
              marginBottom: 16,
            }}
          >
            {loading ? 'Entrando...' : 'Entrar'}
          </button>

          <p style={{ textAlign: 'center', fontSize: 13, color: '#64748B' }}>
            Não tem conta?{' '}
            <Link to="/" style={{ color: '#F59E0B', textDecoration: 'none' }}>
              Comece o diagnóstico gratuito
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}
