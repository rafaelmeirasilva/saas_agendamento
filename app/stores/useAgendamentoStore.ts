import { defineStore } from 'pinia'

export const useAgendamentoStore = defineStore('agendamento', () => {
  // Estado
  const dataReferencia = ref<Date>(new Date())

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

  return {
    dataReferencia,
    diasSemana,
    avancarSemana,
    voltarSemana
  }
})
