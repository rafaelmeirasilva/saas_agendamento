<template>
  <div class="p-8">
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-3xl font-bold text-neutral-900">Especialidades</h1>
      
      <BaseButton variant="primary" size="md" :disabled="!isAdmin" @click="openModalNova">
        <PlusIcon class="w-5 h-5 mr-2" />
        Adicionar Especialidade
      </BaseButton>
    </div>
    
    <EspecialidadesTable 
      :especialidades="especialidades"
      :loading="loading"
      :error="error"
      :isAdmin="isAdmin"
      @edit="openModalEditar"
      @delete="handleDelete"
    />

    <EspecialidadeModal
      ref="modalRef"
      :isOpen="modalAberto"
      :isEdicao="isEdicao"
      :id="especialidadeIdEdicao"
      @close="closeModal"
      @save="handleSalvar"
    />

    <ConfirmDialog
      :isOpen="confirmDialogAberto"
      title="Excluir Especialidade"
      :message="confirmMessage"
      :loading="deletando"
      @confirm="confirmarExclusao"
      @cancel="cancelarExclusao"
      @close="cancelarExclusao"
    />
  </div>
</template>

<script setup lang="ts">
import { PlusIcon } from '@heroicons/vue/24/outline'

const userStore = useUserStore()
const { isAdmin, loading: userLoading } = storeToRefs(userStore)

const { especialidades, loading, error, fetchEspecialidades, addEspecialidade, updateEspecialidade, deleteEspecialidade } = useEspecialidades()
const { showSuccess, showError } = useNotification()

const modalAberto = ref(false)
const isEdicao = ref(false)
const especialidadeIdEdicao = ref<number | undefined>(undefined)
const modalRef = ref<any>(null)

const confirmDialogAberto = ref(false)
const confirmMessage = ref('')
const especialidadeIdExclusao = ref<number | undefined>(undefined)
const deletando = ref(false)

const openModalNova = () => {
  isEdicao.value = false
  especialidadeIdEdicao.value = undefined
  modalAberto.value = true
}

const openModalEditar = (id: number) => {
  isEdicao.value = true
  especialidadeIdEdicao.value = id
  modalAberto.value = true
}

const closeModal = () => {
  console.log('closeModal chamado - definindo modalAberto para false')
  modalAberto.value = false
  isEdicao.value = false
  especialidadeIdEdicao.value = undefined
  console.log('modalAberto.value agora é:', modalAberto.value)
}

const handleSalvar = async (data: { id?: number; especialidade: string }) => {
  console.log('1. Iniciando salvamento:', data)
  
  // Ativa o loading no modal
  modalRef.value?.startSaving()
  
  try {
    if (isEdicao.value && data.id) {
      console.log('2. Modo edição - atualizando ID:', data.id, 'para:', data.especialidade)
      await updateEspecialidade(data.id, data.especialidade)
    } else {
      console.log('2. Modo criação - adicionando:', data.especialidade)
      await addEspecialidade(data.especialidade)
    }
    
    console.log('3. Salvamento concluído sem erros')
    
    // IMPORTANTE: Aguardar um tick para garantir que o banco atualizou
    await new Promise(resolve => setTimeout(resolve, 100))
    
    // Atualiza a lista
    console.log('4. Buscando especialidades atualizada')
    await fetchEspecialidades()
    console.log('5. Lista atualizada. Total:', especialidades.value.length)
    
    // Para o loading
    modalRef.value?.stopSaving()
    
    // Mostra notificação
    const mensagem = isEdicao.value ? 'Especialidade atualizada com sucesso!' : 'Especialidade criada com sucesso!'
    showSuccess(mensagem)
    
    // Fecha o modal
    console.log('6. Fechando modal')
    modalAberto.value = false
    isEdicao.value = false
    especialidadeIdEdicao.value = undefined
    
  } catch (err: any) {
    console.error('ERRO CAPTURADO no handleSalvar:', err)
    showError(err.message || 'Erro ao salvar especialidade')
    modalRef.value?.stopSaving()
  }
  
  console.log('7. handleSalvar finalizado')
}

const handleDelete = (id: number) => {
  console.log('Solicitando exclusão de ID:', id)
  
  // Buscar o nome da especialidade para exibir na mensagem
  const especialidade = especialidades.value.find(e => e.id === id)
  const nomeEspecialidade = especialidade?.especialidade || 'esta especialidade'
  
  especialidadeIdExclusao.value = id
  confirmMessage.value = `Tem certeza que deseja excluir "${nomeEspecialidade}"? Esta ação não pode ser desfeita.`
  confirmDialogAberto.value = true
}

const confirmarExclusao = async () => {
  if (!especialidadeIdExclusao.value) return
  
  try {
    deletando.value = true
    
    const result = await deleteEspecialidade(especialidadeIdExclusao.value)
    
    if (result?.success) {
      showSuccess(result.message)
      await fetchEspecialidades()
      confirmDialogAberto.value = false
      especialidadeIdExclusao.value = undefined
    }
  } catch (err: any) {
    console.error('Erro ao excluir especialidade:', err)
    showError(err.message || 'Erro ao excluir especialidade')
  } finally {
    deletando.value = false
  }
}

const cancelarExclusao = () => {
  confirmDialogAberto.value = false
  especialidadeIdExclusao.value = undefined
  confirmMessage.value = ''
}

onMounted(() => {
  fetchEspecialidades()
})

definePageMeta({
  layout: 'default'
})
</script>
