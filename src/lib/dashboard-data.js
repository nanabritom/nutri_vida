import { supabase } from './supabase'

export const fetchDashboardData = async (userId) => {
  try {
    // 1. Total Pacientes
    const { count: totalPacientes, error: errorPacientes } = await supabase
      .from('pacientes')
      .select('*', { count: 'exact', head: true })
      .eq('nutricionista_id', userId)

    if (errorPacientes) throw errorPacientes

    // Buscamos os IDs dos pacientes deste nutri para filtrar consultas
    const { data: pacientes, error: errP } = await supabase
      .from('pacientes')
      .select('id, nome')
      .eq('nutricionista_id', userId)

    if (errP) throw errP
    const patientIds = pacientes.map(p => p.id)

    if (patientIds.length === 0) {
      return { totalPacientes: 0, consultasSemana: 0, pacientesSemRetorno: [] }
    }

    // 2. Consultas da Semana
    const now = new Date()
    const startOfWeek = new Date(now)
    startOfWeek.setDate(now.getDate() - now.getDay()) // Domingo
    startOfWeek.setHours(0, 0, 0, 0)
    
    const endOfWeek = new Date(startOfWeek)
    endOfWeek.setDate(startOfWeek.getDate() + 6) // Sábado
    endOfWeek.setHours(23, 59, 59, 999)

    const { count: consultasSemana, error: errorConsultas } = await supabase
      .from('consultas')
      .select('*', { count: 'exact', head: true })
      .in('paciente_id', patientIds)
      .gte('data_consulta', startOfWeek.toISOString())
      .lte('data_consulta', endOfWeek.toISOString())

    if (errorConsultas) throw errorConsultas

    // 3. Pacientes Sem Retorno
    const { data: consultas, error: errC } = await supabase
      .from('consultas')
      .select('paciente_id, data_consulta')
      .in('paciente_id', patientIds)

    if (errC) throw errC

    const trintaDiasAtras = new Date()
    trintaDiasAtras.setDate(now.getDate() - 30)

    const pacientesSemRetorno = pacientes.filter(p => {
      const consultasDoPaciente = consultas
        .filter(c => c.paciente_id === p.id)
        .map(c => new Date(c.data_consulta))
        .sort((a, b) => b - a)

      if (consultasDoPaciente.length === 0) return false

      const últimaConsulta = consultasDoPaciente[0]
      const temFutura = consultasDoPaciente.some(d => d > now)

      return últimaConsulta < trintaDiasAtras && !temFutura
    })

    return {
      totalPacientes,
      consultasSemana,
      pacientesSemRetorno
    }
  } catch (error) {
    console.error('Erro ao buscar dados do dashboard:', error)
    throw error
  }
}
