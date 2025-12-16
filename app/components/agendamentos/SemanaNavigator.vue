<template>
  <div class="flex items-center gap-3">
    <!-- Botão voltar -->
    <button
      @click="agendamentoStore.voltarSemana()"
      class="p-2 rounded-lg bg-white border border-neutral-300 hover:bg-neutral-100 hover:border-neutral-400 transition-all"
      title="Semana anterior"
    >
      <ChevronLeftIcon class="w-5 h-5 text-neutral-600" />
    </button>
    
    <!-- Texto da semana -->
    <div class="min-w-[120px] text-center">
      <p class="text-base font-semibold text-neutral-900">
        {{ formatarPeriodoSemana }}
      </p>
    </div>
    
    <!-- Botão avançar -->
    <button
      @click="agendamentoStore.avancarSemana()"
      class="p-2 rounded-lg bg-white border border-neutral-300 hover:bg-neutral-100 hover:border-neutral-400 transition-all"
      title="Próxima semana"
    >
      <ChevronRightIcon class="w-5 h-5 text-neutral-600" />
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/vue/24/outline'
import { useAgendamentoStore } from '../../stores/useAgendamentoStore'

const agendamentoStore = useAgendamentoStore()

const formatarPeriodoSemana = computed(() => {
  const dias = agendamentoStore.diasSemana
  
  if (dias.length === 0) return ''
  
  const primeiroDia = dias[0]
  const ultimoDia = dias[dias.length - 1]
  
  if (!primeiroDia || !ultimoDia) return ''
  
  const formatarData = (data: Date) => {
    const dia = data.getDate().toString().padStart(2, '0')
    const mes = (data.getMonth() + 1).toString().padStart(2, '0')
    return `${dia}/${mes}`
  }
  
  return `${formatarData(primeiroDia)} - ${formatarData(ultimoDia)}`
})
</script>
