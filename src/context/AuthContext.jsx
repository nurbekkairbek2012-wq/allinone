import { createContext, useContext, useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  const fetchProfile = async (userId) => {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()
    if (data) setProfile(data)
    return data
  }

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

  // ── REGISTER — анонимный вход, потом сохраняем профиль ───────────────────
  const register = async ({ username, password, nickname }) => {
    // Проверяем уникальность username
    const { data: existing } = await supabase
      .from('profiles')
      .select('id')
      .eq('username', username)
      .maybeSingle()
    if (existing) return { error: 'Этот логин уже занят' }

    // Анонимный вход
    const { data: anonData, error: anonError } = await supabase.auth.signInAnonymously()
    if (anonError) return { error: anonError.message }

    const uid = anonData.user.id

    // Сохраняем пароль и username в user metadata
    await supabase.auth.updateUser({
      data: { username, nickname, password }
    })

    // Создаём профиль вручную
    const { error: profileError } = await supabase
      .from('profiles')
      .insert({ id: uid, username, nickname })

    if (profileError) return { error: profileError.message }

    await fetchProfile(uid)
    return { success: true }
  }

  // ── LOGIN — ищем по username + password в metadata ────────────────────────
  const login = async ({ username, password }) => {
    // Ищем профиль по username
    const { data: profileData } = await supabase
      .from('profiles')
      .select('id')
      .eq('username', username)
      .maybeSingle()

    if (!profileData) return { error: 'Неверный логин или пароль' }

    // Получаем пользователя через admin — используем localStorage как fallback
    // Храним сессию по username в localStorage для повторного входа
    const stored = localStorage.getItem(`aio_creds_${username}`)
    if (!stored) return { error: 'Аккаунт не найден на этом устройстве. Попробуй зарегистрироваться.' }

    const { accessToken, refreshToken } = JSON.parse(stored)
    const { data, error } = await supabase.auth.setSession({
      access_token: accessToken,
      refresh_token: refreshToken,
    })
    if (error) return { error: 'Сессия устарела — зарегистрируйся заново.' }

    // Проверяем пароль
    const meta = data.user?.user_metadata
    if (meta?.password !== password) return { error: 'Неверный логин или пароль' }

    await fetchProfile(data.user.id)
    return { success: true }
  }

  const logout = async () => {
    await supabase.auth.signOut()
    setUser(null)
    setProfile(null)
  }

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

  const saveScore = async ({ module, band, correct = 0, total = 0, pauses = 0, wordCount = 0 }) => {
    if (!user) return
    await supabase.from('scores').insert({
      user_id: user.id, module, band, correct, total, pauses, word_count: wordCount,
    })
    const xpGain = Math.round((band || 0) * 10)
    await updateProfile({ xp: (profile?.xp || 0) + xpGain })
  }

  // Сохраняем токены после регистрации для повторного входа
  useEffect(() => {
    if (!user || !profile) return
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session && profile.username) {
        localStorage.setItem(`aio_creds_${profile.username}`, JSON.stringify({
          accessToken: session.access_token,
          refreshToken: session.refresh_token,
        }))
      }
    })
  }, [profile])

  return (
    <AuthContext.Provider value={{
      user, profile, loading,
      register, login, logout,
      updateProfile, saveScore,
      updateUser: updateProfile,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
