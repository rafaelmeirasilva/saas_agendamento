import type { Agendamento } from '../../shared/types/Agendamento'

// Estado compartilhado (singleton)
const agendamentos = ref<Agendamento[]>([])
const loading = ref(false)
const error = ref<string | null>(null)

export const useAgendamentos = () => {
  const supabase = useSupabaseClient()

  /**
   * Busca agendamentos por profissional
   * @param profissionalId ID do profissional
   * @param dataInicio Data inicial (opcional) - formato YYYY-MM-DD
   * @param dataFim Data final (opcional) - formato YYYY-MM-DD
   * @returns Lista de agendamentos não cancelados
   */
  const fetchAgendamentosPorProfissional = async (
    profissionalId: number,
    dataInicio?: string,
    dataFim?: string
  ) => {
    try {
      loading.value = true
      error.value = null

      let query = supabase
        .from('ag_agendamentos')
        .select('*')
        .eq('profissional_id', profissionalId)
        .eq('cancelado', false)  // Apenas não cancelados
        .order('data', { ascending: true })
        .order('hora_inicio', { ascending: true })

      // Filtros opcionais de data
      if (dataInicio) {
        query = query.gte('data', dataInicio)
      }
      if (dataFim) {
        query = query.lte('data', dataFim)
      }

      const { data, error: fetchError } = await query

      if (fetchError) throw fetchError
      
      agendamentos.value = [...(data as Agendamento[])]
      
      return agendamentos.value
    } catch (err: any) {
      error.value = err.message || 'Erro ao buscar agendamentos'
      console.error('❌ Erro ao buscar agendamentos:', err)
      return []
    } finally {
      loading.value = false
    }
  }

  /**
   * Limpa o estado dos agendamentos
   */
  const clearAgendamentos = () => {
    agendamentos.value = []
    error.value = null
  }

  return {
    agendamentos: readonly(agendamentos),
    loading: readonly(loading),
    error: readonly(error),
    fetchAgendamentosPorProfissional,
    clearAgendamentos
  }
}
