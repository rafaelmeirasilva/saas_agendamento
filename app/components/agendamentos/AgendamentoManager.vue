<template>
  <div class="flex flex-col h-full">
    <!-- Header - Navegação e Informações -->
    <div class="flex items-center px-6 py-6 mb-6 bg-white border-b border-neutral-200">
      <!-- Esquerda: Navegador de Semana -->
      <div class="flex-1 flex justify-start">
        <SemanaNavigator />
      </div>
      
      <!-- Centro: Informações do Profissional -->
      <div class="flex-shrink-0">
        <ProfissionalInfo />
      </div>
      
      <!-- Direita: Botão Novo -->
      <div class="flex-1 flex justify-end">
        <BaseButton variant="primary" size="md" @click="abrirModalNovoAgendamento">
          Novo
        </BaseButton>
      </div>
    </div>
    
    <!-- Modal de Novo Agendamento -->
    <NovoAgendamentoModal
      :isOpen="modalNovoAgendamentoAberto"
      :profissionalId="agendamentoStore.profissionalId"
      :profissionalNome="profissionalAtual?.profissional_nome"
      :profissionalEspecialidade="profissionalAtual?.especialidade"
      :diasSemana="agendamentoStore.diasSemana"
      :clientes="clientes"
      :agendamentos="agendamentoStore.agendamentos"
      @close="fecharModalNovoAgendamento"
      @save="handleSalvarAgendamento"
    />
    
    <!-- Modal de Editar Agendamento -->
    <EditarAgendamentoModal
      :isOpen="modalEditarAgendamentoAberto"
      :agendamento="agendamentoSelecionado"
      :profissionalNome="profissionalAtual?.profissional_nome"
      :profissionalEspecialidade="profissionalAtual?.especialidade"
      :clientes="clientes"
      @close="fecharModalEditarAgendamento"
      @save="handleEditarAgendamento"
      @cancel="handleCancelarAgendamento"
    />
    
    <!-- Confirmação de Cancelamento -->
    <ConfirmDialog
      :isOpen="modalConfirmarCancelamento"
      title="Cancelar Agendamento"
      :message="`Tem certeza que deseja cancelar o agendamento '${agendamentoSelecionado?.titulo || 'Sem título'}'? Esta ação não pode ser desfeita. O agendamento será marcado como cancelado.`"
      confirmText="Sim, Cancelar"
      cancelText="Não, Manter"
      @confirm="confirmarCancelamento"
      @cancel="modalConfirmarCancelamento = false"
      @close="modalConfirmarCancelamento = false"
    />
    
    <!-- Header de Dias + Corpo com Grid -->
    <div class="flex flex-col">
      <!-- Linha: Lista de Dias -->
      <ListaDias :diasSemana="agendamentoStore.diasSemana" />
      
      <!-- Corpo - Régua + Grid de Agendamentos -->
      <div class="flex overflow-auto" style="max-height: 960px;">
        <!-- Régua de Horários -->
        <ReguaHorarios />
        
        <!-- Grid de Agendamentos (7 colunas para os dias) -->
        <div class="flex-1 flex gap-1">
          <ItemAgendamento 
            v-for="(dia, index) in agendamentoStore.diasSemana" 
            :key="index" 
            :data="dia"
            @editarAgendamento="abrirModalEditarAgendamento"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import SemanaNavigator from './SemanaNavigator.vue'
import ProfissionalInfo from './ProfissionalInfo.vue'
import ListaDias from './ListaDias.vue'
import ReguaHorarios from './ReguaHorarios.vue'
import ItemAgendamento from './ItemAgendamento.vue'
import NovoAgendamentoModal from './NovoAgendamentoModal.vue'
import EditarAgendamentoModal from './EditarAgendamentoModal.vue'
import ConfirmDialog from '../ConfirmDialog.vue'
import BaseButton from '../BaseButton.vue'
import { useAgendamentoStore } from '../../stores/useAgendamentoStore'
import { useUserStore } from '../../stores/useUserStore'
import { useProfissionais } from '../../composables/useProfissionais'
import { useClientes } from '../../composables/useClientes'
import { useAgendamentos } from '../../composables/useAgendamentos'
import { useNotification } from '../../composables/useNotification'
import type { Agendamento } from '../../../shared/types/Agendamento'

const agendamentoStore = useAgendamentoStore()
const userStore = useUserStore()
const { profissionais, fetchProfissionais } = useProfissionais()
const { clientes, fetchClientes } = useClientes()
const { addAgendamento, updateAgendamento, cancelarAgendamento } = useAgendamentos()
const { showSuccess, showError } = useNotification()

// Estado dos modais
const modalNovoAgendamentoAberto = ref(false)
const modalEditarAgendamentoAberto = ref(false)
const agendamentoSelecionado = ref<Agendamento | null>(null)
const modalConfirmarCancelamento = ref(false)

// Profissional atual (computed para usar no modal)
const profissionalAtual = computed(() => {
  if (!agendamentoStore.profissionalId || profissionais.value.length === 0) {
    return null
  }
  return profissionais.value.find(p => p.profissional_id === agendamentoStore.profissionalId) || null
})

// Funções do modal
const abrirModalNovoAgendamento = () => {
  console.log('🖱️ [AgendamentoManager] Botão Novo clicado')
  console.log('👤 [AgendamentoManager] Profissional atual:', profissionalAtual.value)
  modalNovoAgendamentoAberto.value = true
}

const fecharModalNovoAgendamento = () => {
  console.log('🔵 [AgendamentoManager] Fechando modal')
  modalNovoAgendamentoAberto.value = false
}

// Funções do modal de edição
const abrirModalEditarAgendamento = (agendamento: Agendamento) => {
  console.log('🖱️ [AgendamentoManager] Abrindo modal de edição para:', agendamento.id)
  agendamentoSelecionado.value = agendamento
  modalEditarAgendamentoAberto.value = true
}

const fecharModalEditarAgendamento = () => {
  console.log('🔵 [AgendamentoManager] Fechando modal de edição')
  modalEditarAgendamentoAberto.value = false
  agendamentoSelecionado.value = null
}

const handleSalvarAgendamento = async (data: any) => {
  console.log('💾 [AgendamentoManager] Salvando agendamento:', data)
  
  try {
    // Validar dados obrigatórios
    if (!data.profissionalId || !data.clienteId || !data.data || !data.horaInicio || !data.horaFim || !data.titulo) {
      console.error('❌ [AgendamentoManager] Dados incompletos')
      return
    }

    // Chamar função de adicionar agendamento
    const novoAgendamento = await addAgendamento({
      profissional_id: data.profissionalId,
      cliente_id: parseInt(data.clienteId, 10),
      data: data.data,
      hora_inicio: data.horaInicio,
      hora_final: data.horaFim,
      titulo: data.titulo,
      descricao: data.descricao || undefined,
      cor: data.cor
    })

    console.log('✅ [AgendamentoManager] Agendamento criado:', novoAgendamento)
    showSuccess('Agendamento criado com sucesso!')

    // Recarregar agendamentos do store
    await agendamentoStore.carregarAgendamentosSemana(true)

    // Fechar modal
    fecharModalNovoAgendamento()
  } catch (err: any) {
    console.error('❌ [AgendamentoManager] Erro ao salvar agendamento:', err)
    showError('Erro ao criar agendamento. Tente novamente.')
  }
}

// Handler de editar agendamento
const handleEditarAgendamento = async (data: { titulo: string, descricao?: string, cor: string }) => {
  console.log('💾 [AgendamentoManager] Editando agendamento:', agendamentoSelecionado.value?.id, data)
  
  try {
    if (!agendamentoSelecionado.value?.id) {
      console.error('❌ [AgendamentoManager] Agendamento não selecionado')
      return
    }

    // Chamar função de atualizar agendamento
    await updateAgendamento(agendamentoSelecionado.value.id, {
      titulo: data.titulo,
      descricao: data.descricao,
      cor: data.cor
    })

    console.log('✅ [AgendamentoManager] Agendamento atualizado')
    showSuccess('Agendamento atualizado com sucesso!')

    // Recarregar agendamentos do store
    await agendamentoStore.carregarAgendamentosSemana(true)

    // Fechar modal
    fecharModalEditarAgendamento()
  } catch (err: any) {
    console.error('❌ [AgendamentoManager] Erro ao editar agendamento:', err)
    showError('Erro ao editar agendamento. Tente novamente.')
  }
}

// Handler de cancelar agendamento (abre confirmação)
const handleCancelarAgendamento = () => {
  console.log('⚠️ [AgendamentoManager] Solicitando confirmação de cancelamento:', agendamentoSelecionado.value?.id)
  modalConfirmarCancelamento.value = true
}

// Handler de confirmação de cancelamento
const confirmarCancelamento = async () => {
  console.log('🗑️ [AgendamentoManager] Cancelando agendamento:', agendamentoSelecionado.value?.id)
  
  try {
    if (!agendamentoSelecionado.value?.id) {
      console.error('❌ [AgendamentoManager] Agendamento não selecionado')
      return
    }

    // Chamar função de cancelar agendamento
    await cancelarAgendamento(agendamentoSelecionado.value.id)

    console.log('✅ [AgendamentoManager] Agendamento cancelado')
    showSuccess('Agendamento cancelado com sucesso!')

    // Recarregar agendamentos do store
    await agendamentoStore.carregarAgendamentosSemana(true)

    // Fechar modais
    modalConfirmarCancelamento.value = false
    fecharModalEditarAgendamento()
  } catch (err: any) {
    console.error('❌ [AgendamentoManager] Erro ao cancelar agendamento:', err)
    showError('Erro ao cancelar agendamento. Tente novamente.')
  }
}

// Inicializar profissional
onMounted(async () => {
  console.log('🔵 [AgendamentoManager] Iniciando...')
  
  // Buscar profissionais e clientes em paralelo
  await Promise.all([
    fetchProfissionais(),
    fetchClientes()
  ])
  
  console.log('🔵 [AgendamentoManager] Profissionais carregados:', profissionais.value)
  console.log('📦 [AgendamentoManager] Clientes carregados:', clientes.value.length)
  
  // Timeout para garantir que o profissional seja carregado
  setTimeout(() => {
    console.log('🔵 [AgendamentoManager] Definindo profissional...')
    console.log('🔵 [AgendamentoManager] UserStore profile:', userStore.profile)
    
    // Encontrar profissional do usuário logado
    const userId = userStore.profile?.id
    console.log('🔵 [AgendamentoManager] User ID:', userId)
    
    if (userId) {
      const profissional = profissionais.value.find(p => p.profile_id === userId)
      console.log('🔵 [AgendamentoManager] Profissional encontrado:', profissional)
      
      if (profissional) {
        console.log('✅ [AgendamentoManager] Setando profissional ID:', profissional.profissional_id)
        agendamentoStore.setProfissional(profissional.profissional_id)
      } else if (profissionais.value.length > 0 && profissionais.value[0]) {
        // Fallback: usar o primeiro profissional da lista
        console.log('⚠️ [AgendamentoManager] Usando primeiro profissional da lista:', profissionais.value[0].profissional_id)
        agendamentoStore.setProfissional(profissionais.value[0].profissional_id)
      } else {
        console.error('❌ [AgendamentoManager] Nenhum profissional disponível')
      }
    } else if (profissionais.value.length > 0 && profissionais.value[0]) {
      // Se não tiver usuário logado, usar o primeiro
      console.log('⚠️ [AgendamentoManager] Sem userId, usando primeiro profissional:', profissionais.value[0].profissional_id)
      agendamentoStore.setProfissional(profissionais.value[0].profissional_id)
    } else {
      console.error('❌ [AgendamentoManager] Sem userId e sem profissionais')
    }
  }, 100)
})

// Watch: Recarrega agendamentos quando o PROFISSIONAL muda
watch(
  () => agendamentoStore.profissionalId,
  async (novoProfissionalId) => {
    console.log('👁️ [Watch profissionalId] Mudou para:', novoProfissionalId)
    if (novoProfissionalId) {
      console.log('📅 [Watch profissionalId] Carregando agendamentos...')
      await agendamentoStore.carregarAgendamentosSemana()
      console.log('✅ [Watch profissionalId] Agendamentos carregados:', agendamentoStore.agendamentos.length)
    }
  }
)

// Watch: Recarrega agendamentos quando a SEMANA muda
watch(
  () => agendamentoStore.dataReferencia,
  async () => {
    if (agendamentoStore.profissionalId) {
      await agendamentoStore.carregarAgendamentosSemana()
    }
  }
)
</script>
