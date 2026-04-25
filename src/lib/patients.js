import { supabase } from './supabase'

export const getPatients = async (nutriId, search = '') => {
  let query = supabase
    .from('pacientes')
    .select(`
      id, 
      nome, 
      objetivo_texto,
      objetivos,
      consultas (
        data_consulta
      )
    `)
    .eq('nutricionista_id', nutriId)
    .order('nome')

  if (search) {
    query = query.ilike('nome', `%${search}%`)
  }

  const { data, error } = await query
  if (error) throw error

  // Processar para pegar a última consulta
  return data.map(p => ({
    ...p,
    ultima_consulta: p.consultas?.sort((a, b) => new Date(b.data_consulta) - new Date(a.data_consulta))[0]?.data_consulta || null
  }))
}

export const createPatient = async (patientData) => {
  const { data, error } = await supabase
    .from('pacientes')
    .insert([patientData])
    .select()

  if (error) throw error
  return data[0]
}

export const getPatientById = async (patientId) => {
  const { data, error } = await supabase
    .from('pacientes')
    .select('*')
    .eq('id', patientId)
    .single()

  if (error) throw error
  return data
}

export const updatePatient = async (patientId, patientData) => {
  const { data, error } = await supabase
    .from('pacientes')
    .update(patientData)
    .eq('id', patientId)
    .select()

  if (error) throw error
  return data[0]
}
