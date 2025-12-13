<template>
  <div class="p-8">
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-3xl font-bold text-neutral-900">Profissionais</h1>
      
      <BaseButton variant="primary" size="md" :disabled="!isAdmin" @click="openModalNovo">
        <PlusIcon class="w-5 h-5 mr-2" />
        Adicionar Profissional
      </BaseButton>
    </div>
    
    <ProfissionaisTable 
      :profissionais="profissionais"
      :loading="loading"
      :error="error"
      :isAdmin="isAdmin"
      @edit="openModalEditar"
      @delete="handleDelete"
    />

    <ProfissionalModal
      ref="modalRef"
      :isOpen="modalAberto"
      :isEdicao="isEdicao"
      :id="profissionalIdEdicao"
      :perfis="perfis"
      :especialidades="especialidades"
      :profissionalData="profissionalSelecionado"
      @close="closeModal"
      @save="handleSalvar"
    />

    <ConfirmDialog
      :isOpen="confirmDialogAberto"
      title="Deletar Profissional"
      :message="confirmMessage"
      :loading="deletando"
      confirmText="Deletar"
      cancelText="Cancelar"
      @confirm="confirmarExclusao"
      @cancel="cancelarExclusao"
      @close="cancelarExclusao"
    />
  </div>
</template>

<script setup lang="ts">
import { PlusIcon } from '@heroicons/vue/24/outline'

const userStore = useUserStore()
const { isAdmin } = storeToRefs(userStore)

const { profissionais, loading, error, fetchProfissionais, getProfissionalById, addProfissional, updateProfissional, deleteProfissional } = useProfissionais()
const { perfis, fetchPerfis } = usePerfis()
const { especialidades, fetchEspecialidades } = useEspecialidades()
const { showSuccess, showError } = useNotification()

const modalAberto = ref(false)
const isEdicao = ref(false)
const profissionalIdEdicao = ref<number | undefined>(undefined)
const modalRef = ref<any>(null)

const confirmDialogAberto = ref(false)
const confirmMessage = ref('')
const profissionalIdExclusao = ref<number | undefined>(undefined)
const deletando = ref(false)

const profissionalSelecionado = computed(() => {
  if (profissionalIdEdicao.value) {
    return getProfissionalById(profissionalIdEdicao.value) || null
  }
  return null
})

const openModalNovo = () => {
  console.log('Abrindo modal para novo profissional. isAdmin:', isAdmin.value)
  isEdicao.value = false
  profissionalIdEdicao.value = undefined
  modalAberto.value = true
}

const openModalEditar = (id: number) => {
  console.log('Abrindo modal para editar profissional ID:', id)
  const profissional = getProfissionalById(id)
  console.log('Dados do profissional:', profissional)
  
  isEdicao.value = true
  profissionalIdEdicao.value = id
  modalAberto.value = true
}

const closeModal = () => {
  modalAberto.value = false
  isEdicao.value = false
  profissionalIdEdicao.value = undefined
}

// Watch para monitorar mudanças no isAdmin
watch(isAdmin, (newValue, oldValue) => {
  console.log('⚠️ isAdmin mudou:', { oldValue, newValue, profile: userStore.profile })
})

const handleSalvar = async (data: { id?: number; profile_id: number; especialidade_id: number }) => {
  console.log('1. Iniciando salvamento:', data)
  console.log('1.1 isAdmin antes de salvar:', isAdmin.value)
  
  // Ativa o loading no modal
  modalRef.value?.startSaving()
  
  try {
    if (isEdicao.value && data.id) {
      console.log('2. Modo edição - atualizando profissional ID:', data.id)
      await updateProfissional(data.id, data.profile_id, data.especialidade_id)
      
      console.log('3. Atualização concluída sem erros')
      console.log('3.1 isAdmin após atualizar:', isAdmin.value)
      
      // Aguardar um tick para garantir que o banco atualizou
      await new Promise(resolve => setTimeout(resolve, 100))
      
      // Atualiza a lista
      console.log('4. Buscando profissionais atualizada')
      await fetchProfissionais()
      console.log('5. Lista atualizada. Total:', profissionais.value.length)
      console.log('5.1 isAdmin após fetch:', isAdmin.value)
      
      // Para o loading
      modalRef.value?.stopSaving()
      
      // Mostra notificação
      console.log('🔔 Exibindo notificação de sucesso: Profissional atualizado!')
      showSuccess('Profissional atualizado com sucesso!')
      console.log('🔔 Notificação exibida')
      
      // Fecha o modal
      console.log('6. Fechando modal')
      console.log('6.1 isAdmin antes de fechar modal:', isAdmin.value)
      modalAberto.value = false
      isEdicao.value = false
      profissionalIdEdicao.value = undefined
      console.log('6.2 isAdmin após fechar modal:', isAdmin.value)
    } else {
      console.log('2. Modo criação - adicionando')
      await addProfissional(data.profile_id, data.especialidade_id)
      
      console.log('3. Salvamento concluído sem erros')
      console.log('3.1 isAdmin após salvar:', isAdmin.value)
      
      // Aguardar um tick para garantir que o banco atualizou
      await new Promise(resolve => setTimeout(resolve, 100))
      
      // Atualiza a lista
      console.log('4. Buscando profissionais atualizada')
      await fetchProfissionais()
      console.log('5. Lista atualizada. Total:', profissionais.value.length)
      console.log('5.1 isAdmin após fetch:', isAdmin.value)
      
      // Para o loading
      modalRef.value?.stopSaving()
      
      // Mostra notificação
      showSuccess('Profissional criado com sucesso!')
      
      // Fecha o modal
      console.log('6. Fechando modal')
      console.log('6.1 isAdmin antes de fechar modal:', isAdmin.value)
      modalAberto.value = false
      isEdicao.value = false
      profissionalIdEdicao.value = undefined
      console.log('6.2 isAdmin após fechar modal:', isAdmin.value)
    }
  } catch (err: any) {
    console.error('ERRO CAPTURADO no handleSalvar:', err)
    showError(err.message || 'Erro ao salvar profissional')
    modalRef.value?.stopSaving()
  }
  
  console.log('7. handleSalvar finalizado')
  console.log('7.1 isAdmin final:', isAdmin.value)
}

const handleDelete = (id: number) => {
  console.log('Solicitando exclusão do profissional ID:', id)
  
  // Buscar o nome do profissional para exibir na mensagem
  const profissional = getProfissionalById(id)
  const nomeProfissional = profissional?.profissional_nome || 'este profissional'
  
  profissionalIdExclusao.value = id
  confirmMessage.value = `Tem certeza que deseja deletar o profissional "${nomeProfissional}"? Esta ação não pode ser desfeita.`
  confirmDialogAberto.value = true
}

const confirmarExclusao = async () => {
  if (!profissionalIdExclusao.value) return
  
  try {
    deletando.value = true
    
    const result = await deleteProfissional(profissionalIdExclusao.value)
    
    if (result?.success) {
      showSuccess(result.message)
      await fetchProfissionais()
      confirmDialogAberto.value = false
      profissionalIdExclusao.value = undefined
    }
  } catch (err: any) {
    console.error('Erro ao excluir profissional:', err)
    showError(err.message || 'Erro ao excluir profissional')
  } finally {
    deletando.value = false
  }
}

const cancelarExclusao = () => {
  confirmDialogAberto.value = false
  profissionalIdExclusao.value = undefined
  confirmMessage.value = ''
}

onMounted(async () => {
  // Sempre buscar o perfil do usuário ao carregar a página
  console.log('🔄 Carregando perfil do usuário...')
  await userStore.fetchProfile()
  
  console.log('📊 Status do usuário:', {
    isAdmin: isAdmin.value,
    profile: userStore.profile
  })
  
  // Buscar todas as informações necessárias
  await Promise.all([
    fetchProfissionais(),
    fetchPerfis(),
    fetchEspecialidades()
  ])
  
  console.log('✅ Dados carregados:', {
    profissionais: profissionais.value.length,
    perfis: perfis.value.length,
    especialidades: especialidades.value.length,
    isAdmin: isAdmin.value
  })
})

definePageMeta({
  layout: 'default'
})
</script>
