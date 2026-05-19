import { createContext, useContext, useEffect, useState } from 'react'
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  createUserWithEmailAndPassword,
} from 'firebase/auth'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { auth, db } from './firebase'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user,      setUser]      = useState(undefined)
  const [clientDoc, setClientDoc] = useState(undefined)
  const [loading,   setLoading]   = useState(true)

  useEffect(() => {
    let active = true

    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u)
      if (!u) {
        if (active) { setClientDoc(null); setLoading(false) }
        return
      }
      if (active) { setLoading(true); setClientDoc(undefined) }
      try {
        const snap = await getDoc(doc(db, 'clients', u.uid))
        if (active) setClientDoc(snap.exists() ? { id: snap.id, ...snap.data() } : null)
      } catch (err) {
        console.error('[Adcode.me Auth] Erro ao buscar clientDoc:', err)
        if (active) setClientDoc(null)
      }
      if (active) setLoading(false)
    })

    return () => { active = false; unsub() }
  }, [])

  const login = async (email, password) => {
    const cred = await signInWithEmailAndPassword(auth, email, password)
    // Garante que o doc clients/uid existe
    const ref = doc(db, 'clients', cred.user.uid)
    const snap = await getDoc(ref)
    if (!snap.exists()) {
      await setDoc(ref, {
        email: cred.user.email,
        uid: cred.user.uid,
        plan: 'trial',
        onboardingStatus: 'pending',
        createdAt: new Date(),
      })
    }
    return cred.user
  }

  const logout = () => signOut(auth)

  return (
    <AuthContext.Provider value={{ user, loading, clientDoc, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
