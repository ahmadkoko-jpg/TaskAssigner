import { createContext, useContext, useEffect, useState } from 'react'
import { ensureSeeded, getUsers, getSession, setSession, clearSession } from '../utils/storage'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [ready, setReady] = useState(false)

  
  useEffect(() => {
    ensureSeeded()
    const existing = getSession()
    if (existing) setUser(existing)
    setReady(true)
  }, [])

  function login(username, password) {
    const users = getUsers()
    const match = users.find(
      (u) => u.username.toLowerCase() === username.trim().toLowerCase() && u.password === password
    )
    if (!match) {
      return { ok: false, error: 'Username ya password ghalat hai.' }
    }
    setUser(match)
    setSession(match)
    return { ok: true, user: match }
  }

  function logout() {
    setUser(null)
    clearSession()
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, ready }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
