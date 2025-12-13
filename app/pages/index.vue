<template>
  <div class="p-8 flex flex-col h-full">
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-3xl font-bold text-neutral-900">Agendamentos</h1>
    </div>
    
    <AgendamentoManager class="flex-1" />
  </div>
</template>

<script setup lang="ts">
import AgendamentoManager from '../components/agendamentos/AgendamentoManager.vue'
import { useAgendamentoStore } from '../stores/useAgendamentoStore'

const userStore = useUserStore()
const agendamentoStore = useAgendamentoStore()

onMounted(() => {
  // Store já está inicializado automaticamente
  console.log('📅 Store de agendamento inicializado')
  console.log('Data de referência:', agendamentoStore.dataReferencia)
  console.log('Dias da semana:', agendamentoStore.diasSemana)
})

definePageMeta({
  layout: 'default'
})
</script>
