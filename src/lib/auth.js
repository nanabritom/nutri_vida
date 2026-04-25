import { supabase } from './supabase'

export const signIn = async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })
  if (error) throw error
  return data
}

export const signUp = async (nome, email, password) => {
  // 1. Sign up user in Supabase Auth
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: nome
      }
    }
  })

  if (authError) throw authError

  // 2. Insert into nutricionistas table
  const { error: dbError } = await supabase
    .from('nutricionistas')
    .insert([
      { 
        id: authData.user.id,
        nome: nome,
        email: email 
      }
    ])

  if (dbError) throw dbError

  return authData
}

export const signOut = async () => {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

export const getSession = async () => {
  const { data: { session }, error } = await supabase.auth.getSession()
  if (error) throw error
  return session
}

export const onAuthStateChange = (callback) => {
  return supabase.auth.onAuthStateChange(callback)
}
