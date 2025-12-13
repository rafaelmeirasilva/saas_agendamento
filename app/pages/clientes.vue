<template>
  <div class="p-8">
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-3xl font-bold text-neutral-900">Clientes</h1>
      
      <BaseButton variant="primary" size="md" @click="openModalNovo">
        <PlusIcon class="w-5 h-5 mr-2" />
        Adicionar Cliente
      </BaseButton>
    </div>
    
    <ClientesTable 
      :clientes="clientes"
      :loading="loading"
      :error="error"
      @edit="openModalEditar"
      @delete="handleDelete"
    />

    <ClienteModal
      ref="modalRef"
      :isOpen="modalAberto"
      :isEdicao="isEdicao"
      :id="clienteIdEdicao"
      :clienteData="clienteSelecionado"
      @close="closeModal"
      @save="handleSalvar"
    />

    <ConfirmDialog
      :isOpen="confirmDialogAberto"
      title="Excluir Cliente"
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

const { clientes, loading, error, fetchClientes, addCliente, updateCliente, deleteCliente } = useClientes()
const { showSuccess, showError } = useNotification()

const modalAberto = ref(false)
const isEdicao = ref(false)
const clienteIdEdicao = ref<number | undefined>(undefined)
const clienteSelecionado = ref<any>(null)
const modalRef = ref<any>(null)

const confirmDialogAberto = ref(false)
const confirmMessage = ref('')
const clienteIdExclusao = ref<number | undefined>(undefined)
const deletando = ref(false)

const openModalNovo = () => {
  isEdicao.value = false
  clienteIdEdicao.value = undefined
  clienteSelecionado.value = null
  modalAberto.value = true
}

const openModalEditar = (cliente: any) => {
  isEdicao.value = true
  clienteIdEdicao.value = cliente.id
  clienteSelecionado.value = { ...cliente }
  modalAberto.value = true
}

const closeModal = () => {
  modalAberto.value = false
  isEdicao.value = false
  clienteIdEdicao.value = undefined
  clienteSelecionado.value = null
}

const handleSalvar = async (data: { 
  id?: number
  nome: string
  cpf: string
  email?: string | null
  telefone?: string | null
  endereco?: string | null
}) => {
  modalRef.value?.startSaving()
  
  try {
    if (isEdicao.value && data.id) {
      await updateCliente({
        clienteId: data.id,
        nome: data.nome,
        cpf: data.cpf,
        email: data.email,
        telefone: data.telefone,
        endereco: data.endereco
      })
    } else {
      await addCliente({
        cpf: data.cpf,
        nome: data.nome,
        email: data.email,
        telefone: data.telefone,
        endereco: data.endereco
      })
    }
    
    await fetchClientes()
    
    // Fecha o modal primeiro
    modalAberto.value = false
    isEdicao.value = false
    clienteIdEdicao.value = undefined
    clienteSelecionado.value = null
    
    // Aguarda um pouco e mostra o toast
    await new Promise(resolve => setTimeout(resolve, 200))
    const mensagem = isEdicao.value ? 'Cliente atualizado com sucesso!' : 'Cliente criado com sucesso!'
    showSuccess(mensagem)
    
  } catch (err: any) {
    showError(err.message || 'Erro ao salvar cliente')
  } finally {
    modalRef.value?.stopSaving()
  }
}

const handleDelete = (id: number) => {
  const cliente = clientes.value.find(c => c.id === id)
  const nomeCliente = cliente?.nome || 'este cliente'
  
  clienteIdExclusao.value = id
  confirmMessage.value = `Tem certeza que deseja excluir "${nomeCliente}"? Esta a\u00e7\u00e3o n\u00e3o pode ser desfeita.`
  confirmDialogAberto.value = true
}

const confirmarExclusao = async () => {
  if (!clienteIdExclusao.value) return
  
  try {
    deletando.value = true
    
    await deleteCliente(clienteIdExclusao.value)
    await fetchClientes()
    
    // Fecha o dialog primeiro
    confirmDialogAberto.value = false
    clienteIdExclusao.value = undefined
    
    // Aguarda um pouco e mostra o toast
    await new Promise(resolve => setTimeout(resolve, 200))
    showSuccess('Cliente excluído com sucesso!')
    
  } catch (err: any) {
    showError(err.message || 'Erro ao excluir cliente')
  } finally {
    deletando.value = false
  }
}

const cancelarExclusao = () => {
  confirmDialogAberto.value = false
  clienteIdExclusao.value = undefined
  confirmMessage.value = ''
}

onMounted(() => {
  fetchClientes()
})

definePageMeta({
  layout: 'default'
})
</script>
