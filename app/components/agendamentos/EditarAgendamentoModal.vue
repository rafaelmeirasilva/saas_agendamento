<template>
  <BaseModal
    :isOpen="isOpen"
    title="Editar Agendamento"
    size="lg"
    :showCancelButton="true"
    :showConfirmButton="true"
    cancelText="Fechar"
    confirmText="Salvar Alterações"
    :confirmDisabled="!isFormValid"
    :loading="isSaving"
    @close="handleClose"
    @cancel="handleClose"
    @confirm="handleSalvar"
  >
    <form class="space-y-4" @submit.prevent="handleSalvar">
      <!-- Profissional (readonly/disabled) -->
      <div class="space-y-2">
        <label class="block text-sm font-medium text-neutral-700">
          Profissional
        </label>
        <div class="flex items-center gap-3 px-4 py-2 bg-neutral-100 border border-neutral-300 rounded-lg opacity-60 cursor-not-allowed">
          <div class="flex items-center justify-center w-10 h-10 bg-neutral-300 text-neutral-600 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <div>
            <p class="text-sm font-medium text-neutral-700">
              {{ profissionalNome || 'Carregando...' }}
            </p>
            <p class="text-xs text-neutral-500">
              {{ profissionalEspecialidade || 'Sem especialidade' }}
            </p>
          </div>
        </div>
      </div>

      <!-- Cliente (disabled) -->
      <div class="space-y-2">
        <label class="block text-sm font-medium text-neutral-700">
          Cliente
        </label>
        <input
          type="text"
          :value="clienteNome"
          disabled
          class="w-full px-4 py-2 bg-neutral-100 border border-neutral-300 rounded-lg text-neutral-700 opacity-60 cursor-not-allowed"
        />
      </div>

      <!-- Título (editável) -->
      <BaseInput
        id="titulo-edit"
        v-model="formData.titulo"
        type="text"
        label="Título"
        placeholder="Ex: Consulta de rotina"
        :required="true"
        :disabled="isSaving"
        :error="errors.titulo"
      />

      <!-- Descrição (editável) -->
      <div class="space-y-2">
        <label for="descricao-edit" class="block text-sm font-medium text-neutral-700">
          Descrição
        </label>
        <textarea
          id="descricao-edit"
          v-model="formData.descricao"
          rows="3"
          :disabled="isSaving"
          class="w-full px-4 py-2 border border-neutral-300 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none disabled:bg-neutral-100 disabled:cursor-not-allowed"
          placeholder="Adicione observações ou detalhes sobre o agendamento"
        ></textarea>
      </div>

      <!-- Cor do Agendamento (editável) -->
      <div class="space-y-2">
        <label class="block text-sm font-medium text-neutral-700">
          Cor do Agendamento
        </label>
        <div class="flex items-center gap-3">
          <div 
            class="w-12 h-12 rounded-lg border-2 border-neutral-300 shadow-sm cursor-pointer transition-transform hover:scale-105"
            :style="{ backgroundColor: formData.cor }"
            @click="mostrarPaletaCores = !mostrarPaletaCores"
          ></div>
          
          <button
            type="button"
            class="px-4 py-2 text-sm font-medium text-neutral-700 bg-white border border-neutral-300 rounded-lg hover:bg-neutral-50 transition-colors"
            :disabled="isSaving"
            @click="mostrarPaletaCores = !mostrarPaletaCores"
          >
            {{ mostrarPaletaCores ? 'Fechar' : 'Escolher Cor' }}
          </button>
          
          <span class="text-sm text-neutral-500 font-mono">{{ formData.cor }}</span>
        </div>
        
        <!-- Paleta de Cores -->
        <div v-if="mostrarPaletaCores" class="grid grid-cols-6 gap-2 p-4 bg-neutral-50 rounded-lg border border-neutral-200">
          <button
            v-for="cor in coresPredefinidas"
            :key="cor.valor"
            type="button"
            class="w-full aspect-square rounded-lg border-2 transition-all hover:scale-110 hover:shadow-md"
            :class="[
              formData.cor === cor.valor ? 'border-neutral-900 ring-2 ring-neutral-900 ring-offset-2' : 'border-neutral-300'
            ]"
            :style="{ backgroundColor: cor.valor }"
            :title="cor.nome"
            :disabled="isSaving"
            @click="selecionarCor(cor.valor)"
          >
            <svg
              v-if="formData.cor === cor.valor"
              xmlns="http://www.w3.org/2000/svg"
              class="w-6 h-6 mx-auto"
              :class="cor.textoClaro ? 'text-white' : 'text-neutral-900'"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="3"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Data (disabled) -->
      <BaseInput
        id="data-edit"
        :modelValue="dataFormatada"
        type="text"
        label="Data"
        disabled
      />

      <!-- Horários (disabled) -->
      <div class="grid grid-cols-2 gap-4">
        <BaseInput
          id="hora-inicio-edit"
          :modelValue="formData.horaInicio"
          type="text"
          label="Hora Início"
          disabled
        />

        <BaseInput
          id="hora-fim-edit"
          :modelValue="formData.horaFim"
          type="text"
          label="Hora Fim"
          disabled
        />
      </div>

      <!-- Botão Cancelar Agendamento -->
      <div class="pt-4 border-t border-neutral-200">
        <button
          v-if="!agendamentoCancelado"
          type="button"
          class="w-full px-4 py-2 text-sm font-medium text-white bg-error-600 hover:bg-error-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          :disabled="isSaving"
          @click="handleCancelarAgendamento"
        >
          Cancelar Agendamento
        </button>
        <div v-else class="p-4 bg-error-50 border border-error-200 rounded-lg">
          <p class="text-sm font-medium text-error-800">
            ❌ Este agendamento foi cancelado
          </p>
          <p class="text-xs text-error-600 mt-1">
            Cancelado em: {{ canceladoEmFormatado }}
          </p>
        </div>
      </div>
    </form>
  </BaseModal>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import BaseModal from '../BaseModal.vue'
import BaseInput from '../BaseInput.vue'
import type { Agendamento } from '../../../shared/types/Agendamento'
import type { Cliente } from '../../../shared/types/Cliente'

interface Props {
  isOpen: boolean
  agendamento: Agendamento | null
  profissionalNome?: string
  profissionalEspecialidade?: string
  clientes: readonly Cliente[]
}

const props = defineProps<Props>()

const emit = defineEmits<{
  close: []
  save: [data: {
    id: number
    titulo: string
    descricao: string
    cor: string
  }]
  cancelar: [id: number]
}>()

// Estado
const isSaving = ref(false)
const mostrarPaletaCores = ref(false)

// Cores predefinidas
const coresPredefinidas = [
  { nome: 'Azul Claro', valor: '#DBE9FE', textoClaro: false },
  { nome: 'Roxo Claro', valor: '#E9D5FF', textoClaro: false },
  { nome: 'Verde Claro', valor: '#D1FAE5', textoClaro: false },
  { nome: 'Amarelo Claro', valor: '#FEF3C7', textoClaro: false },
  { nome: 'Rosa Claro', valor: '#FCE7F3', textoClaro: false },
  { nome: 'Cinza Claro', valor: '#F3F4F6', textoClaro: false },
  
  { nome: 'Azul', valor: '#93C5FD', textoClaro: false },
  { nome: 'Roxo', valor: '#C4B5FD', textoClaro: false },
  { nome: 'Verde', valor: '#6EE7B7', textoClaro: false },
  { nome: 'Amarelo', valor: '#FCD34D', textoClaro: false },
  { nome: 'Rosa', valor: '#F9A8D4', textoClaro: false },
  { nome: 'Cinza', valor: '#D1D5DB', textoClaro: false },
  
  { nome: 'Azul Escuro', valor: '#3B82F6', textoClaro: true },
  { nome: 'Roxo Escuro', valor: '#8B5CF6', textoClaro: true },
  { nome: 'Verde Escuro', valor: '#10B981', textoClaro: true },
  { nome: 'Laranja', valor: '#F59E0B', textoClaro: true },
  { nome: 'Vermelho', valor: '#EF4444', textoClaro: true },
  { nome: 'Cinza Escuro', valor: '#6B7280', textoClaro: true }
]

const formData = ref({
  titulo: '',
  descricao: '',
  cor: '#DBE9FE',
  horaInicio: '',
  horaFim: ''
})

const errors = ref({
  titulo: ''
})

// Computeds
const agendamentoCancelado = computed(() => {
  return props.agendamento?.cancelado || false
})

const canceladoEmFormatado = computed(() => {
  if (!props.agendamento?.cancelado_as) return ''
  
  const data = new Date(props.agendamento.cancelado_as)
  return data.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
})

const clienteNome = computed(() => {
  if (!props.agendamento?.cliente_id) return 'Cliente não informado'
  
  const cliente = props.clientes.find(c => c.id === props.agendamento!.cliente_id)
  return cliente?.nome || 'Cliente não encontrado'
})

const dataFormatada = computed(() => {
  if (!props.agendamento?.data) return ''
  
  const [ano, mes, dia] = props.agendamento.data.split('-')
  return `${dia}/${mes}/${ano}`
})

const isFormValid = computed(() => {
  return formData.value.titulo.trim() !== '' && !agendamentoCancelado.value
})

// Funções
const selecionarCor = (cor: string) => {
  console.log('🎨 [EditarAgendamentoModal] Cor selecionada:', cor)
  formData.value.cor = cor
}

const resetForm = () => {
  console.log('🔄 [EditarAgendamentoModal] Resetando formulário')
  
  formData.value = {
    titulo: '',
    descricao: '',
    cor: '#DBE9FE',
    horaInicio: '',
    horaFim: ''
  }
  
  errors.value = {
    titulo: ''
  }
  
  mostrarPaletaCores.value = false
  isSaving.value = false
}

const handleClose = () => {
  console.log('🔵 [EditarAgendamentoModal] Fechando modal')
  resetForm()
  emit('close')
}

const handleSalvar = () => {
  console.log('💾 [EditarAgendamentoModal] Salvando alterações')
  
  // Validar título
  if (!formData.value.titulo.trim()) {
    errors.value.titulo = 'Digite um título'
    return
  }
  
  if (!props.agendamento?.id) {
    console.error('❌ [EditarAgendamentoModal] Sem ID do agendamento')
    return
  }
  
  isSaving.value = true
  
  emit('save', {
    id: props.agendamento.id,
    titulo: formData.value.titulo.trim(),
    descricao: formData.value.descricao.trim(),
    cor: formData.value.cor
  })
}

const handleCancelarAgendamento = () => {
  console.log('🗑️ [EditarAgendamentoModal] Cancelar agendamento')
  
  if (!props.agendamento?.id) {
    console.error('❌ [EditarAgendamentoModal] Sem ID do agendamento')
    return
  }
  
  // Confirmar cancelamento
  if (confirm('Tem certeza que deseja cancelar este agendamento?')) {
    isSaving.value = true
    emit('cancelar', props.agendamento.id)
  }
}

// Watch para preencher formulário quando agendamento mudar
watch(() => props.isOpen, (isOpen) => {
  console.log('👁️ [EditarAgendamentoModal] Modal abriu:', isOpen)
  
  if (isOpen && props.agendamento) {
    console.log('📦 [EditarAgendamentoModal] Carregando dados:', props.agendamento)
    
    // Preencher formulário
    formData.value.titulo = props.agendamento.titulo || ''
    formData.value.descricao = props.agendamento.descricao || ''
    formData.value.cor = props.agendamento.cor || '#DBE9FE'
    
    // Formatar horas (remover timezone se houver)
    const formatarHora = (hora: string | null): string => {
      if (!hora) return ''
      // Remover timezone e segundos: "10:00:00-03:00" -> "10:00"
      return hora.split(':').slice(0, 2).join(':')
    }
    
    formData.value.horaInicio = formatarHora(props.agendamento.hora_inicio)
    formData.value.horaFim = formatarHora(props.agendamento.hora_final)
  } else if (!isOpen) {
    resetForm()
  }
})

// Expor método para parar loading
defineExpose({
  stopSaving: () => { isSaving.value = false }
})
</script>
