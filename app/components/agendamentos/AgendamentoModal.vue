<template>
  <BaseModal
    :isOpen="isOpen"
    title="Novo Agendamento"
    size="lg"
    :loading="false"
    confirmText="Salvar"
    cancelText="Cancelar"
    @close="handleClose"
    @cancel="handleClose"
    @confirm="handleSave"
  >
    <div class="space-y-5">
      <!-- Profissional (Readonly) -->
      <div>
        <label class="block text-sm font-medium text-neutral-700 mb-2">
          Profissional
        </label>
        <div class="relative">
          <div class="flex items-center gap-3 px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-lg">
            <div class="flex items-center justify-center w-10 h-10 bg-primary-100 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 text-primary-600">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
            </div>
            <div class="flex-1">
              <p class="text-sm font-semibold text-neutral-900">
                {{ profissionalNome || 'Carregando...' }}
              </p>
              <p class="text-xs text-neutral-600">
                {{ profissionalEspecialidade || 'Sem especialidade' }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Cliente -->
      <div>
        <label class="block text-sm font-medium text-neutral-700 mb-2">
          Cliente <span class="text-red-500">*</span>
        </label>
        <BaseSelect
          id="agendamento-cliente"
          v-model="formData.clienteId"
          placeholder="Selecione um cliente"
          :options="clienteOptions"
        />
        <p class="mt-1 text-xs text-neutral-500">
          Não encontrou o cliente? 
          <button type="button" class="text-primary-600 hover:text-primary-700 font-medium">
            Cadastrar novo cliente
          </button>
        </p>
      </div>

      <!-- Título -->
      <div>
        <label class="block text-sm font-medium text-neutral-700 mb-2">
          Título <span class="text-red-500">*</span>
        </label>
        <BaseInput
          v-model="formData.titulo"
          type="text"
          placeholder="Ex: Consulta de rotina"
        />
      </div>

      <!-- Descrição -->
      <div>
        <label class="block text-sm font-medium text-neutral-700 mb-2">
          Descrição
        </label>
        <textarea
          v-model="formData.descricao"
          rows="3"
          placeholder="Adicione observações sobre o agendamento..."
          class="w-full px-4 py-2.5 border border-neutral-300 rounded-lg text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"
        ></textarea>
      </div>

      <!-- Data -->
      <div>
        <label class="block text-sm font-medium text-neutral-700 mb-2">
          Data <span class="text-red-500">*</span>
        </label>
        <BaseSelect
          id="agendamento-data"
          v-model="formData.data"
          placeholder="Selecione uma data"
          :options="dataOptions"
          @update:modelValue="handleDataChange"
        />
      </div>

      <!-- Horários (aparece após selecionar data) -->
      <div v-if="formData.data" class="grid grid-cols-2 gap-4">
        <!-- Hora Início -->
        <div>
          <label class="block text-sm font-medium text-neutral-700 mb-2">
            Hora Início <span class="text-red-500">*</span>
          </label>
          <BaseSelect
            id="agendamento-hora-inicio"
            v-model="formData.horaInicio"
            placeholder="Selecione"
            :options="horaOptions"
          />
        </div>

        <!-- Hora Fim -->
        <div>
          <label class="block text-sm font-medium text-neutral-700 mb-2">
            Hora Fim <span class="text-red-500">*</span>
          </label>
          <BaseSelect
            id="agendamento-hora-fim"
            v-model="formData.horaFim"
            placeholder="Selecione"
            :options="horaOptions"
            :disabled="!formData.horaInicio"
          />
        </div>
      </div>
    </div>
  </BaseModal>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import BaseModal from '../BaseModal.vue'
import BaseInput from '../BaseInput.vue'
import BaseSelect from '../BaseSelect.vue'

interface Props {
  isOpen: boolean
  profissionalId?: string
  profissionalNome?: string
  profissionalEspecialidade?: string
  diasSemana?: Array<{ data: string; diaSemana: string; diaNumero: number }>
}

const props = withDefaults(defineProps<Props>(), {
  profissionalId: undefined,
  profissionalNome: '',
  profissionalEspecialidade: '',
  diasSemana: () => []
})

const emit = defineEmits<{
  close: []
  save: [data: any]
}>()

// Form data
const formData = ref({
  clienteId: '',
  titulo: '',
  descricao: '',
  data: '',
  horaInicio: '',
  horaFim: ''
})

// Opções de cliente (mockado por enquanto)
const clienteOptions = computed(() => [
  { value: '1', label: 'João Silva' },
  { value: '2', label: 'Maria Santos' },
  { value: '3', label: 'Pedro Oliveira' }
])

// Opções de data (dias da semana atual)
const dataOptions = computed(() => {
  console.log('📅 [AgendamentoModal] Dias da semana:', props.diasSemana)
  
  return props.diasSemana.map(dia => ({
    value: dia.data,
    label: `${dia.diaSemana}, ${dia.diaNumero}`
  }))
})

// Opções de horário (8h às 22h, intervalo de 30min)
const horaOptions = computed(() => {
  const horas = []
  for (let h = 8; h <= 22; h++) {
    for (let m = 0; m < 60; m += 30) {
      if (h === 22 && m > 0) break // Para em 22:00
      const hora = `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`
      horas.push({ value: hora, label: hora })
    }
  }
  return horas
})

// Handlers
const handleClose = () => {
  console.log('🔵 [AgendamentoModal] Fechando modal')
  resetForm()
  emit('close')
}

const handleSave = () => {
  console.log('💾 [AgendamentoModal] Salvando agendamento:', formData.value)
  // TODO: Implementar validação e lógica de salvamento
  emit('save', formData.value)
  handleClose()
}

const handleDataChange = (novaData: string) => {
  console.log('📅 [AgendamentoModal] Data selecionada:', novaData)
  // Limpa os horários quando a data muda
  formData.value.horaInicio = ''
  formData.value.horaFim = ''
}

const resetForm = () => {
  console.log('🗑️ [AgendamentoModal] Resetando formulário')
  formData.value = {
    clienteId: '',
    titulo: '',
    descricao: '',
    data: '',
    horaInicio: '',
    horaFim: ''
  }
}

// Watch para logs
watch(() => props.isOpen, (isOpen) => {
  if (isOpen) {
    console.log('🔵 [AgendamentoModal] Modal aberto')
    console.log('👤 [AgendamentoModal] Profissional:', props.profissionalNome)
    console.log('📅 [AgendamentoModal] Dias disponíveis:', props.diasSemana.length)
  }
})
</script>
