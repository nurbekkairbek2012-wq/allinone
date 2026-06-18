import { createContext, useContext, useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  // ── fetch profile from DB ──────────────────────────────────────────────────
  const fetchProfile = async (userId) => {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()
    if (data) setProfile(data)
    return data
  }

  // ── init session ──────────────────────────────────────────────────────────
  useEffect(() => {
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      setUser(session?.user ?? null)
      if (session?.user) await fetchProfile(session.user.id)
      setLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      setUser(session?.user ?? null)
      if (session?.user) await fetchProfile(session.user.id)
      else setProfile(null)
    })

    return () => subscription.unsubscribe()
  }, [])

  // ── register ──────────────────────────────────────────────────────────────
  const register = async ({ username, password, nickname }) => {
    // Check username unique
    const { data: existing } = await supabase
      .from('profiles')
      .select('id')
      .eq('username', username)
      .maybeSingle()
    if (existing) return { error: 'Этот логин уже занят' }

    const email = `${username}@allinone.local` // synthetic email
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { username, nickname } },
    })
    if (error) return { error: error.message }
    if (data.user) await fetchProfile(data.user.id)
    return { success: true }
  }

  // ── login ─────────────────────────────────────────────────────────────────
  const login = async ({ username, password }) => {
    const email = `${username}@allinone.local`
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) return { error: 'Неверный логин или пароль' }
    if (data.user) await fetchProfile(data.user.id)
    return { success: true }
  }

  // ── logout ────────────────────────────────────────────────────────────────
  const logout = async () => {
    await supabase.auth.signOut()
    setUser(null)
    setProfile(null)
  }

  // ── update profile ────────────────────────────────────────────────────────
  const updateProfile = async (patch) => {
    if (!user) return
    const { data } = await supabase
      .from('profiles')
      .update(patch)
      .eq('id', user.id)
      .select()
      .single()
    if (data) setProfile(data)
  }

  // ── save score ────────────────────────────────────────────────────────────
  const saveScore = async ({ module, band, correct, total, pauses = 0, wordCount = 0 }) => {
    if (!user) return
    await supabase.from('scores').insert({
      user_id: user.id, module, band, correct, total, pauses, word_count: wordCount,
    })
    // Add XP
    const xpGain = Math.round(band * 10)
    await updateProfile({ xp: (profile?.xp || 0) + xpGain })
  }

  return (
    <AuthContext.Provider value={{
      user, profile, loading,
      register, login, logout,
      updateProfile, saveScore,
      // legacy compat alias
      updateUser: updateProfile,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
