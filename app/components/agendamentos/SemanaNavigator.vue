<template>
  <div class="flex flex-col items-center gap-3">
    <!-- Texto da semana -->
    <div class="text-center">
      <p class="text-sm font-medium text-neutral-700">
        {{ formatarPeriodoSemana }}
      </p>
    </div>
    
    <!-- Botões de navegação -->
    <div class="flex items-center gap-4">
      <button
        @click="agendamentoStore.voltarSemana()"
        class="p-2 rounded-lg bg-white border border-neutral-300 hover:bg-neutral-50 hover:border-primary-500 transition-all shadow-sm"
        title="Semana anterior"
      >
        <ChevronLeftIcon class="w-5 h-5 text-neutral-700" />
      </button>
      
      <button
        @click="agendamentoStore.avancarSemana()"
        class="p-2 rounded-lg bg-white border border-neutral-300 hover:bg-neutral-50 hover:border-primary-500 transition-all shadow-sm"
        title="Próxima semana"
      >
        <ChevronRightIcon class="w-5 h-5 text-neutral-700" />
      </button>
    </div>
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
  
  const formatarData = (data: Date) => {
    const dia = data.getDate().toString().padStart(2, '0')
    const mes = (data.getMonth() + 1).toString().padStart(2, '0')
    return `${dia}/${mes}`
  }
  
  return `${formatarData(primeiroDia)} - ${formatarData(ultimoDia)}`
})
</script>
