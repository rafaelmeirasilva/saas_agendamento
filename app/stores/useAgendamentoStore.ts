import { defineStore } from 'pinia'
import { useAgendamentos } from '../composables/useAgendamentos'
import type { Agendamento } from '../../shared/types/Agendamento'

export const useAgendamentoStore = defineStore('agendamento', () => {
  // Estado
  const dataReferencia = ref<Date>(new Date())
  const profissionalId = ref<number | null>(null)
  const agendamentos = ref<Agendamento[]>([])
  
  // Cache de agendamentos por semana
  // Chave: "profissionalId-dataInicio-dataFim"
  const cacheAgendamentos = ref<Map<string, Agendamento[]>>(new Map())
  
  // Composable para buscar agendamentos
  const { fetchAgendamentosPorProfissional, loading } = useAgendamentos()

  // Computed - diasSemana reativo que se atualiza automaticamente
  const diasSemana = computed(() => {
    const dias: Date[] = []
    const referencia = new Date(dataReferencia.value)
    
    // Descobrir qual dia da semana é (0 = domingo, 6 = sábado)
    const diaSemanaAtual = referencia.getDay()
    
    // Calcular o domingo dessa semana
    const domingo = new Date(referencia)
    domingo.setDate(referencia.getDate() - diaSemanaAtual)
    
    // Criar array com os 7 dias da semana (domingo a sábado)
    for (let i = 0; i < 7; i++) {
      const dia = new Date(domingo)
      dia.setDate(domingo.getDate() + i)
      dias.push(dia)
    }
    
    return dias
  })

  // Ações
  const avancarSemana = () => {
    const novaData = new Date(dataReferencia.value)
    novaData.setDate(novaData.getDate() + 7)
    dataReferencia.value = novaData
  }

  const voltarSemana = () => {
    const novaData = new Date(dataReferencia.value)
    novaData.setDate(novaData.getDate() - 7)
    dataReferencia.value = novaData
  }
  
  // Definir profissional atual
  const setProfissional = (id: number) => {
    console.log('🏥 [Store] setProfissional chamado com ID:', id)
    profissionalId.value = id
  }
  
  // Carregar agendamentos da semana atual
  const carregarAgendamentosSemana = async (forcarAtualizacao = false) => {
    console.log('📅 [Store] carregarAgendamentosSemana chamado')
    console.log('📅 [Store] profissionalId atual:', profissionalId.value)
    
    if (!profissionalId.value) {
      console.warn('⚠️ [Store] Sem profissionalId definido')
      return
    }
    
    const dias = diasSemana.value
    if (dias.length === 0) {
      console.warn('⚠️ [Store] Sem dias na semana')
      return
    }
    
    // Formatar datas para YYYY-MM-DD
    const formatarData = (data: Date) => {
      const ano = data.getFullYear()
      const mes = (data.getMonth() + 1).toString().padStart(2, '0')
      const dia = data.getDate().toString().padStart(2, '0')
      return `${ano}-${mes}-${dia}`
    }
    
    const dataInicio = formatarData(dias[0]!)
    const dataFim = formatarData(dias[dias.length - 1]!)
    
    // Criar chave única para o cache
    const cacheKey = `${profissionalId.value}-${dataInicio}-${dataFim}`
    
    // Verificar se já existe no cache
    if (!forcarAtualizacao && cacheAgendamentos.value.has(cacheKey)) {
      console.log('💾 [Store] Usando agendamentos do cache para:', cacheKey)
      agendamentos.value = cacheAgendamentos.value.get(cacheKey)!
      return
    }
    
    console.log('📅 [Store] Buscando agendamentos de', dataInicio, 'até', dataFim)
    
    const resultado = await fetchAgendamentosPorProfissional(
      profissionalId.value,
      dataInicio,
      dataFim
    )
    
    console.log('✅ [Store] Agendamentos recebidos:', resultado.length)
    
    // Salvar no cache
    cacheAgendamentos.value.set(cacheKey, resultado)
    console.log('💾 [Store] Agendamentos salvos no cache:', cacheKey)
    
    agendamentos.value = resultado
  }
  
  // Limpar cache (útil para forçar atualização)
  const limparCache = () => {
    console.log('🗑️ [Store] Cache limpo')
    cacheAgendamentos.value.clear()
  }

  return {
    dataReferencia,
    diasSemana,
    profissionalId,
    agendamentos,
    loading,
    avancarSemana,
    voltarSemana,
    setProfissional,
    carregarAgendamentosSemana,
    limparCache
  }
})
