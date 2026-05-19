import { useState, useEffect } from 'react'
import {
  collection, query, onSnapshot,
  orderBy, where, doc, getDoc,
} from 'firebase/firestore'
import { db } from '../lib/firebase'

/** Escuta uma coleção em tempo real. Retorna { data, loading, error } */
export function useCollection(collectionPath, constraints = []) {
  const [data, setData]       = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  useEffect(() => {
    const ref = collection(db, collectionPath)
    const q   = query(ref, ...constraints)

    const unsub = onSnapshot(
      q,
      (snap) => {
        setData(snap.docs.map(d => ({ id: d.id, ...d.data() })))
        setLoading(false)
      },
      (err) => {
        setError(err)
        setLoading(false)
      }
    )

    return () => unsub()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [collectionPath])

  return { data, loading, error }
}

/** Escuta um documento específico em tempo real. Retorna { data, loading, error } */
export function useDocument(collectionPath, docId) {
  const [data, setData]       = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  useEffect(() => {
    if (!docId) { setLoading(false); return }
    const ref = doc(db, collectionPath, docId)
    const unsub = onSnapshot(
      ref,
      (snap) => {
        setData(snap.exists() ? { id: snap.id, ...snap.data() } : null)
        setLoading(false)
      },
      (err) => {
        setError(err)
        setLoading(false)
      }
    )
    return () => unsub()
  }, [collectionPath, docId])

  return { data, loading, error }
}
