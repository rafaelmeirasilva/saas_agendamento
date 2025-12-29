<template>
  <div class="bg-white rounded-lg shadow-sm border border-neutral-200 p-6">
    <div class="mb-6 flex items-center justify-between">
      <h2 class="text-xl font-semibold text-neutral-900">Usuários do Sistema</h2>
      
      <BaseButton variant="primary" size="md" @click="openModal">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5 mr-2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
        Novo Usuário
      </BaseButton>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="flex items-center justify-center py-8">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="text-center py-8">
      <p class="text-error-600 text-sm">{{ error }}</p>
    </div>

    <!-- Table -->
    <div v-else class="overflow-x-auto">
      <table class="w-full">
        <thead>
          <tr class="border-b border-neutral-200">
            <th class="text-left py-3 px-4 text-sm font-semibold text-neutral-700">ID</th>
            <th class="text-left py-3 px-4 text-sm font-semibold text-neutral-700">NOME</th>
            <th class="text-left py-3 px-4 text-sm font-semibold text-neutral-700">EMAIL</th>
            <th class="text-left py-3 px-4 text-sm font-semibold text-neutral-700">ROLE</th>
            <th class="text-left py-3 px-4 text-sm font-semibold text-neutral-700">DATA DE CRIAÇÃO</th>
            <th class="text-center py-3 px-4 text-sm font-semibold text-neutral-700">AÇÕES</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="perfil in perfis"
            :key="perfil.id"
            class="border-b border-neutral-100 hover:bg-neutral-50 transition-colors"
          >
            <td class="py-3 px-4 text-sm text-neutral-900">{{ perfil.id }}</td>
            <td class="py-3 px-4 text-sm text-neutral-900">{{ perfil.nome }}</td>
            <td class="py-3 px-4 text-sm text-neutral-600">{{ perfil.email }}</td>
            <td class="py-3 px-4 text-sm">
              <span :class="[
                'px-2 py-1 rounded-full text-xs font-medium',
                perfil.role === 'admin' ? 'bg-error-100 text-error-700' : 'bg-primary-100 text-primary-700'
              ]">
                {{ perfil.role }}
              </span>
            </td>
            <td class="py-3 px-4 text-sm text-neutral-600">{{ formatDate(perfil.created_at) }}</td>
            <td class="py-3 px-4 text-center">
              <button
                @click="confirmarDelecao(perfil)"
                class="inline-flex items-center justify-center p-2 rounded-lg text-error-600 hover:bg-error-50 transition-colors"
                title="Deletar usuário"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                </svg>
              </button>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Empty State -->
      <div v-if="perfis.length === 0" class="text-center py-8">
        <p class="text-neutral-600 text-sm">Nenhum usuário encontrado</p>
      </div>
    </div>

    <!-- Modal de Confirmação -->
    <ConfirmDialog
      :isOpen="modalConfirmacaoAberto"
      title="Deletar Usuário"
      :message="mensagemConfirmacao"
      confirmText="Deletar"
      cancelText="Cancelar"
      :loading="deletando"
      @confirm="executarDelecao"
      @cancel="cancelarDelecao"
      @close="cancelarDelecao"
    />
  </div>
</template>

<script setup lang="ts">
import type { Perfil } from '~/shared/types/Perfil'

const { perfis, loading, error, fetchPerfis } = usePerfis()
const { deleteUser } = useAuth()
const { showSuccess, showError } = useNotification()

const emit = defineEmits<{
  openModal: []
}>()

const modalConfirmacaoAberto = ref(false)
const perfilSelecionado = ref<Perfil | null>(null)
const deletando = ref(false)

const mensagemConfirmacao = computed(() => {
  if (!perfilSelecionado.value) return ''
  return `Tem certeza que deseja deletar o usuário "${perfilSelecionado.value.nome}"?\n\nEsta ação não pode ser desfeita. O usuário será removido permanentemente do sistema.`
})

const openModal = () => {
  console.log('🔵 [TabelaAdmin] Abrindo modal Novo Usuário')
  emit('openModal')
}

const confirmarDelecao = (perfil: Perfil) => {
  console.log('🗑️ [TabelaAdmin] Confirmar deleção do perfil:', perfil.id, perfil.nome)
  perfilSelecionado.value = perfil
  modalConfirmacaoAberto.value = true
}

const executarDelecao = async () => {
  if (!perfilSelecionado.value) return

  console.log('🔄 [TabelaAdmin] Executando deleção do usuário:', perfilSelecionado.value.user_id)
  deletando.value = true

  try {
    await deleteUser(perfilSelecionado.value.user_id)
    
    console.log('✅ [TabelaAdmin] Usuário deletado com sucesso')
    showSuccess('Usuário deletado com sucesso!')
    
    // Recarrega a lista de perfis
    await fetchPerfis()
    
    cancelarDelecao()
  } catch (error: any) {
    console.error('❌ [TabelaAdmin] Erro ao deletar usuário:', error)
    const mensagemErro = error?.data?.message || error?.message || 'Erro ao deletar usuário'
    showError(mensagemErro)
  } finally {
    deletando.value = false
  }
}

const cancelarDelecao = () => {
  console.log('🔵 [TabelaAdmin] Cancelando deleção')
  modalConfirmacaoAberto.value = false
  perfilSelecionado.value = null
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

onMounted(async () => {
  console.log('🔵 [TabelaAdmin] Componente montado')
  await fetchPerfis()
  console.log('📊 [TabelaAdmin] Perfis carregados:', perfis.value.length)
})
</script>