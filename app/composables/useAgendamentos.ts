import type { Agendamento } from '../../shared/types/Agendamento'
import type { AgendamentoCompleto } from '../../shared/types/AgendamentoCompleto'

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

  /**
   * Adiciona um novo agendamento
   * @param dados Dados do agendamento
   * @returns Agendamento criado ou null em caso de erro
   */
  const addAgendamento = async (dados: {
    profissional_id: number
    cliente_id: number
    data: string  // formato YYYY-MM-DD
    hora_inicio: string  // formato HH:MM
    hora_final: string  // formato HH:MM
    titulo: string
    descricao?: string
    cor?: string
  }) => {
    try {
      loading.value = true
      error.value = null

      console.log('💾 [useAgendamentos] Iniciando criação de agendamento')
      console.log('📦 [useAgendamentos] Dados recebidos:', dados)

      // Validações básicas
      if (!dados.profissional_id || !dados.cliente_id) {
        throw new Error('Profissional e Cliente são obrigatórios')
      }

      if (!dados.data || !dados.hora_inicio || !dados.hora_final) {
        throw new Error('Data, hora início e hora final são obrigatórios')
      }

      if (!dados.titulo || dados.titulo.trim() === '') {
        throw new Error('Título é obrigatório')
      }

      // Formatar horas com timezone GMT-3 (São Paulo)
      // Formato: HH:MM:SS-03:00
      const formatarHoraComTimezone = (hora: string): string => {
        // Garantir formato HH:MM ou HH:MM:SS
        const partesHora = hora.split(':')
        const hh = partesHora[0]?.padStart(2, '0') || '00'
        const mm = partesHora[1]?.padStart(2, '0') || '00'
        const ss = partesHora[2]?.padStart(2, '0') || '00'
        
        // Retornar com timezone -03:00 (São Paulo)
        return `${hh}:${mm}:${ss}-03:00`
      }

      const horaInicioFormatada = formatarHoraComTimezone(dados.hora_inicio)
      const horaFinalFormatada = formatarHoraComTimezone(dados.hora_final)

      console.log('🕐 [useAgendamentos] Hora início formatada:', horaInicioFormatada)
      console.log('🕐 [useAgendamentos] Hora final formatada:', horaFinalFormatada)

      // Preparar dados para inserção
      // Nota: id, created_at e user_id são gerados automaticamente pelo Supabase
      const dadosInsercao = {
        profissional_id: dados.profissional_id,
        cliente_id: dados.cliente_id,
        data: dados.data,
        hora_inicio: horaInicioFormatada,
        hora_final: horaFinalFormatada,
        titulo: dados.titulo.trim(),
        descricao: dados.descricao?.trim() || null,
        cor: dados.cor || '#DBE9FE',
        cancelado: false
      }

      console.log('📤 [useAgendamentos] Dados para inserção:', dadosInsercao)

      // Inserir no banco
      const { data: agendamentoCriado, error: insertError } = await supabase
        .from('ag_agendamentos')
        .insert(dadosInsercao as any)
        .select()
        .single()

      if (insertError) {
        console.error('❌ [useAgendamentos] Erro do Supabase:', insertError)
        throw insertError
      }

      console.log('✅ [useAgendamentos] Agendamento criado com sucesso:', agendamentoCriado)

      // Adicionar ao estado local
      if (agendamentoCriado) {
        agendamentos.value = [...agendamentos.value, agendamentoCriado as Agendamento]
      }

      return agendamentoCriado as Agendamento
    } catch (err: any) {
      error.value = err.message || 'Erro ao criar agendamento'
      console.error('❌ [useAgendamentos] Erro ao criar agendamento:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  /**
   * Atualiza um agendamento existente
   * @param id ID do agendamento
   * @param dados Dados para atualizar
   * @returns Agendamento atualizado ou null em caso de erro
   */
  const updateAgendamento = async (
    id: number,
    dados: {
      titulo?: string
      descricao?: string
      cor?: string
    }
  ) => {
    try {
      loading.value = true
      error.value = null

      console.log('📝 [useAgendamentos] Iniciando atualização do agendamento', id)
      console.log('📦 [useAgendamentos] Dados recebidos:', dados)

      // Preparar dados para atualização
      const dadosAtualizacao: any = {}
      
      if (dados.titulo !== undefined) {
        dadosAtualizacao.titulo = dados.titulo.trim()
      }
      
      if (dados.descricao !== undefined) {
        dadosAtualizacao.descricao = dados.descricao.trim() || null
      }
      
      if (dados.cor !== undefined) {
        dadosAtualizacao.cor = dados.cor
      }

      console.log('📤 [useAgendamentos] Dados para atualização:', dadosAtualizacao)

      // Atualizar no banco
      const { data: agendamentoAtualizado, error: updateError } = await supabase
        .from('ag_agendamentos')
        .update(dadosAtualizacao)
        .eq('id', id)
        .select()
        .single()

      if (updateError) {
        console.error('❌ [useAgendamentos] Erro do Supabase:', updateError)
        throw updateError
      }

      console.log('✅ [useAgendamentos] Agendamento atualizado com sucesso:', agendamentoAtualizado)

      // Atualizar no estado local
      if (agendamentoAtualizado) {
        const index = agendamentos.value.findIndex(a => a.id === id)
        if (index !== -1) {
          agendamentos.value = [
            ...agendamentos.value.slice(0, index),
            agendamentoAtualizado as Agendamento,
            ...agendamentos.value.slice(index + 1)
          ]
        }
      }

      return agendamentoAtualizado as Agendamento
    } catch (err: any) {
      error.value = err.message || 'Erro ao atualizar agendamento'
      console.error('❌ [useAgendamentos] Erro ao atualizar agendamento:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  /**
   * Cancela um agendamento
   * @param id ID do agendamento
   * @returns Agendamento cancelado ou null em caso de erro
   */
  const cancelarAgendamento = async (id: number) => {
    try {
      loading.value = true
      error.value = null

      console.log('🗑️ [useAgendamentos] Cancelando agendamento', id)

      // Preparar dados de cancelamento
      const dadosCancelamento = {
        cancelado: true,
        cancelado_as: new Date().toISOString()
      }

      console.log('📤 [useAgendamentos] Dados de cancelamento:', dadosCancelamento)

      // Atualizar no banco
      const { data: agendamentoCancelado, error: cancelError } = await supabase
        .from('ag_agendamentos')
        .update(dadosCancelamento)
        .eq('id', id)
        .select()
        .single()

      if (cancelError) {
        console.error('❌ [useAgendamentos] Erro do Supabase:', cancelError)
        throw cancelError
      }

      console.log('✅ [useAgendamentos] Agendamento cancelado com sucesso:', agendamentoCancelado)

      // Atualizar no estado local
      if (agendamentoCancelado) {
        const index = agendamentos.value.findIndex(a => a.id === id)
        if (index !== -1) {
          agendamentos.value = [
            ...agendamentos.value.slice(0, index),
            agendamentoCancelado as Agendamento,
            ...agendamentos.value.slice(index + 1)
          ]
        }
      }

      return agendamentoCancelado as Agendamento
    } catch (err: any) {
      error.value = err.message || 'Erro ao cancelar agendamento'
      console.error('❌ [useAgendamentos] Erro ao cancelar agendamento:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  /**
   * Busca relatório completo de agendamentos
   * Usa função RPC que bypassa RLS para garantir acesso aos dados de profissionais
   * @param filtros Filtros opcionais
   * @returns Lista de agendamentos com informações completas
   */
  const fetchRelatorioAgendamentos = async (filtros?: {
    profissionalId?: number
    clienteId?: number
    dataInicio?: string  // formato YYYY-MM-DD
    dataFim?: string  // formato YYYY-MM-DD
    incluirCancelados?: boolean
  }) => {
    try {
      loading.value = true
      error.value = null

      console.log('📊 [useAgendamentos] Buscando relatório de agendamentos via RPC')
      console.log('🔍 [useAgendamentos] Filtros:', filtros)

      // Chamar função RPC com SECURITY DEFINER que bypassa RLS
      const { data, error: rpcError } = await supabase.rpc('ag_get_agendamentos_completos', {
        p_profissional_id: filtros?.profissionalId || null,
        p_cliente_id: filtros?.clienteId || null,
        p_data_inicio: filtros?.dataInicio || null,
        p_data_fim: filtros?.dataFim || null,
        p_incluir_cancelados: filtros?.incluirCancelados || false
      } as any)

      if (rpcError) throw rpcError

      console.log('✅ [useAgendamentos] Relatório obtido:', (data as any[])?.length || 0, 'registros')
      
      return (data as AgendamentoCompleto[]) || []
    } catch (err: any) {
      error.value = err.message || 'Erro ao buscar relatório de agendamentos'
      console.error('❌ [useAgendamentos] Erro ao buscar relatório:', err)
      return []
    } finally {
      loading.value = false
    }
  }

  return {
    agendamentos: readonly(agendamentos),
    loading: readonly(loading),
    error: readonly(error),
    fetchAgendamentosPorProfissional,
    fetchRelatorioAgendamentos,
    addAgendamento,
    updateAgendamento,
    cancelarAgendamento,
    clearAgendamentos
  }
}
