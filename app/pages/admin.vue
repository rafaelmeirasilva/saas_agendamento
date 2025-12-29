<template>
  <div class="p-8">
    <h1 class="text-3xl font-bold text-neutral-900 mb-8">Administração</h1>
    
    <!-- Tabela de Usuários -->
    <div class="mt-8">
      <TabelaAdmin @openModal="openNovoUsuarioModal" />
    </div>

    <!-- Modal Novo Usuário -->
    <NovoUsuarioModal
      :isOpen="modalNovoUsuarioAberto"
      @close="closeNovoUsuarioModal"
      @userCreated="handleUserCreated"
    />
  </div>
</template>

<script setup lang="ts">
import { CogIcon, UsersIcon, ChartBarIcon } from '@heroicons/vue/24/outline'

const modalNovoUsuarioAberto = ref(false)
const tabelaAdminRef = ref()

const openNovoUsuarioModal = () => {
  console.log('🔵 [Admin] Abrindo modal Novo Usuário')
  modalNovoUsuarioAberto.value = true
}

const closeNovoUsuarioModal = () => {
  console.log('🔵 [Admin] Fechando modal Novo Usuário')
  modalNovoUsuarioAberto.value = false
}

const handleUserCreated = () => {
  console.log('✅ [Admin] Usuário criado - recarregando lista')
  // Força a TabelaAdmin a recarregar os perfis
  const tabelaAdmin = document.querySelector('[data-component="TabelaAdmin"]')
  if (tabelaAdmin) {
    // Trigger de reload será feito pela própria TabelaAdmin ao remontar
    window.location.reload()
  }
}

definePageMeta({
  layout: 'default',
  middleware: 'auth-admin'
})
</script>
