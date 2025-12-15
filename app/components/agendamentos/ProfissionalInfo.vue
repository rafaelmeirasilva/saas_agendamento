<template>
  <div class="flex flex-col items-center justify-center">
    <h2 class="text-2xl font-bold text-neutral-900">
      {{ profissionalAtual?.profissional_nome || 'Carregando...' }}
    </h2>
    <p class="text-base text-neutral-600 mt-0.5">
      {{ profissionalAtual?.especialidade || 'Sem especialidade' }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useProfissionais } from '../../composables/useProfissionais'
import { useAgendamentoStore } from '../../stores/useAgendamentoStore'

const { profissionais } = useProfissionais()
const agendamentoStore = useAgendamentoStore()

// Busca o profissional pelo ID definido no store
const profissionalAtual = computed(() => {
  console.log('👤 [ProfissionalInfo] profissionalId:', agendamentoStore.profissionalId)
  console.log('👤 [ProfissionalInfo] profissionais:', profissionais.value)
  
  if (!agendamentoStore.profissionalId || profissionais.value.length === 0) {
    console.log('👤 [ProfissionalInfo] Retornando null')
    return null
  }
  
  const encontrado = profissionais.value.find(p => p.profissional_id === agendamentoStore.profissionalId)
  console.log('👤 [ProfissionalInfo] Profissional encontrado:', encontrado)
  
  return encontrado || null
})
</script>
