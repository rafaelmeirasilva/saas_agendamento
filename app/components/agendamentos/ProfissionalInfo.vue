<template>
  <div class="flex flex-col items-center justify-center">
    <h2 class="text-lg font-semibold text-neutral-900">
      {{ profissionalAtual?.profissional_nome || 'Carregando...' }}
    </h2>
    <p class="text-sm text-neutral-600 mt-1">
      {{ profissionalAtual?.especialidade || 'Sem especialidade' }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useUserStore } from '../../stores/useUserStore'
import { useProfissionais } from '../../composables/useProfissionais'

const userStore = useUserStore()
const { profissionais, fetchProfissionais } = useProfissionais()

// Buscar profissional pelo profile_id do usuário logado
const profissionalAtual = computed(() => {
  if (profissionais.value.length === 0) return null
  
  // Tentar encontrar pelo ID do usuário logado
  const userId = userStore.profile?.id
  if (userId) {
    const profissionalLogado = profissionais.value.find(p => p.profile_id === userId)
    if (profissionalLogado) {
      return profissionalLogado
    }
  }
  
  // Se não encontrar, retornar o primeiro da lista
  return profissionais.value[0] || null
})

onMounted(async () => {
  await fetchProfissionais()
})
</script>
