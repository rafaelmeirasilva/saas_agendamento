<template>
  <div class="flex-1 bg-neutral-50 border-r border-neutral-200" style="height: 960px; position: relative;">
    <!-- Grade de fundo alinhada com a régua -->
    <div 
      v-for="hora in 15" 
      :key="hora"
      class="h-16 border-b border-neutral-100"
      style="position: absolute; left: 0; right: 0;"
      :style="{ top: `${(hora - 1) * 64}px` }"
    />
    
    <!-- Agendamentos reais do banco de dados -->
    <SlotAgendamento 
      v-for="(slot, index) in agendamentosDoDia" 
      :key="index"
      :inicio="slot.inicio"
      :fim="slot.fim"
      :titulo="slot.titulo"
      :descricao="slot.descricao"
      :cor="slot.cor"
      @click="handleSlotClick(slot)"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import SlotAgendamento from './SlotAgendamento.vue'
import { useAgendamentoStore } from '../../stores/useAgendamentoStore'
import type { Agendamento } from '../../../shared/types/Agendamento'

interface Props {
  data: Date
}

const props = defineProps<Props>()
const agendamentoStore = useAgendamentoStore()

const emit = defineEmits<{
  editarAgendamento: [agendamento: Agendamento]
}>()

// Converte string de data/hora do banco para Date
const criarDateTime = (data: string, hora: string): Date => {
  const dataPartes = data.split('-').map(Number)
  const ano = dataPartes[0] || 0
  const mes = dataPartes[1] || 0
  const dia = dataPartes[2] || 0
  
  const horaPartes = hora.split(':').map(Number)
  const h = horaPartes[0] || 0
  const m = horaPartes[1] || 0
  const s = horaPartes[2] || 0
  
  return new Date(ano, mes - 1, dia, h, m, s)
}

// Filtra agendamentos do dia atual
const agendamentosDoDia = computed(() => {
  const dataFormatada = `${props.data.getFullYear()}-${(props.data.getMonth() + 1).toString().padStart(2, '0')}-${props.data.getDate().toString().padStart(2, '0')}`
  
  return agendamentoStore.agendamentos
    .filter(ag => ag.data === dataFormatada && !ag.cancelado)
    .filter(ag => ag.hora_inicio && ag.hora_final) // Garantir que tem horários
    .map(ag => ({
      agendamento: ag, // Adicionar referência ao agendamento original
      inicio: criarDateTime(ag.data!, ag.hora_inicio!),
      fim: criarDateTime(ag.data!, ag.hora_final!),
      titulo: ag.titulo || 'Sem título',
      descricao: ag.descricao || undefined,
      cor: ag.cor || '#DBE9FE'
    }))
    .sort((a, b) => a.inicio.getTime() - b.inicio.getTime())
})

// Handler de click no slot
const handleSlotClick = (slot: any) => {
  console.log('🖱️ [ItemAgendamento] Slot clicado, emitindo agendamento:', slot.agendamento.id)
  emit('editarAgendamento', slot.agendamento)
}
</script>

