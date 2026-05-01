import { supabase } from './supabase'

export const getPlansByPatientId = async (patientId) => {
  const { data, error } = await supabase
    .from('planos_alimentares')
    .select('*')
    .eq('paciente_id', patientId)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

export const createPlan = async (planData) => {
  const { data, error } = await supabase
    .from('planos_alimentares')
    .insert([planData])
    .select()

  if (error) throw error
  return data[0]
}

export const getPlanById = async (planId) => {
  const { data, error } = await supabase
    .from('planos_alimentares')
    .select('*')
    .eq('id', planId)
    .single()

  if (error) throw error
  return data
}
