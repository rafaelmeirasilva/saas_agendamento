<template>
  <div>
    <!-- Informações do Profissional (clicável) -->
    <div 
      class="flex flex-col items-center justify-center cursor-pointer hover:opacity-80 transition-opacity"
      @click="abrirModal"
    >
      <h2 class="text-2xl font-bold text-neutral-900">
        {{ profissionalAtual?.profissional_nome || 'Carregando...' }}
      </h2>
      <p class="text-base text-neutral-600 mt-0.5">
        {{ profissionalAtual?.especialidade || 'Sem especialidade' }}
      </p>
    </div>
    
    <!-- Modal de Seleção -->
    <SelecionarProfissionalModal
      :isOpen="modalAberto"
      :profissionais="profissionais"
      :profissionalAtualId="agendamentoStore.profissionalId"
      @close="fecharModal"
      @select="selecionarProfissional"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useProfissionais } from '../../composables/useProfissionais'
import { useAgendamentoStore } from '../../stores/useAgendamentoStore'
import SelecionarProfissionalModal from './SelecionarProfissionalModal.vue'

const { profissionais } = useProfissionais()
const agendamentoStore = useAgendamentoStore()

const modalAberto = ref(false)

const abrirModal = () => {
  console.log('🖱️ [ProfissionalInfo] Abrindo modal de seleção')
  modalAberto.value = true
}

const fecharModal = () => {
  console.log('🔵 [ProfissionalInfo] Fechando modal de seleção')
  modalAberto.value = false
}

const selecionarProfissional = (profissionalId: number) => {
  console.log('✅ [ProfissionalInfo] Profissional selecionado:', profissionalId)
  agendamentoStore.setProfissional(profissionalId)
  fecharModal()
}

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
