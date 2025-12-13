<template>
  <BaseModal
    :isOpen="isOpen"
    :title="modalTitle"
    size="lg"
    :confirmText="confirmText"
    :confirmDisabled="!isFormValid"
    :loading="isSaving"
    @close="handleClose"
    @confirm="handleConfirm"
    @cancel="handleClose"
  >
    <form @submit.prevent="handleConfirm" class="space-y-4">
      <BaseInput
        id="cliente-nome"
        v-model="formData.nome"
        label="Nome"
        placeholder="Nome completo do cliente"
        required
        :error="errors.nome"
        :disabled="isSaving"
        @blur="validateNome"
      />

      <BaseInput
        id="cliente-cpf"
        v-model="formData.cpf"
        label="CPF"
        placeholder="000.000.000-00"
        required
        :error="errors.cpf"
        :disabled="isSaving"
        maxlength="14"
        @input="handleCpfInput"
        @blur="validateCpf"
      />

      <BaseInput
        id="cliente-email"
        v-model="formData.email"
        type="email"
        label="Email"
        placeholder="email@exemplo.com"
        :error="errors.email"
        :disabled="isSaving"
        @blur="validateEmail"
      />

      <BaseInput
        id="cliente-telefone"
        v-model="formData.telefone"
        label="Telefone"
        placeholder="(00) 00000-0000"
        :error="errors.telefone"
        :disabled="isSaving"
        maxlength="15"
        @input="handleTelefoneInput"
        @blur="validateTelefone"
      />

      <BaseInput
        id="cliente-endereco"
        v-model="formData.endereco"
        label="Endereço"
        placeholder="Rua, número, bairro, cidade"
        :error="errors.endereco"
        :disabled="isSaving"
      />
    </form>
  </BaseModal>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'

import type { Cliente } from '../../shared/types/Cliente'

interface Props {
  isOpen: boolean
  isEdicao?: boolean
  id?: number
  clienteData?: Cliente | null
}

const props = withDefaults(defineProps<Props>(), {
  isEdicao: false,
  id: undefined,
  clienteData: null
})

const emit = defineEmits<{
  close: []
  save: [data: { 
    id?: number
    nome: string
    cpf: string
    email?: string | null
    telefone?: string | null
    endereco?: string | null
  }]
}>()

const formData = ref({
  nome: '',
  cpf: '',
  email: '',
  telefone: '',
  endereco: ''
})

const errors = ref({
  nome: '',
  cpf: '',
  email: '',
  telefone: '',
  endereco: ''
})

const isSaving = ref(false)

const modalTitle = computed(() => {
  return props.isEdicao ? 'Editar Cliente' : 'Novo Cliente'
})

const confirmText = computed(() => {
  return props.isEdicao ? 'Salvar' : 'Criar'
})

const isFormValid = computed(() => {
  const nomeValido = formData.value.nome.trim().length >= 3
  const cpfValido = formData.value.cpf.replace(/\D/g, '').length === 11
  return nomeValido && cpfValido && !errors.value.nome && !errors.value.cpf
})

// Máscara de CPF
const formatCpf = (value: string): string => {
  const numbers = value.replace(/\D/g, '').substring(0, 11)
  if (numbers.length <= 3) return numbers
  if (numbers.length <= 6) return `${numbers.slice(0, 3)}.${numbers.slice(3)}`
  if (numbers.length <= 9) return `${numbers.slice(0, 3)}.${numbers.slice(3, 6)}.${numbers.slice(6)}`
  return `${numbers.slice(0, 3)}.${numbers.slice(3, 6)}.${numbers.slice(6, 9)}-${numbers.slice(9)}`
}

const handleCpfInput = (event: Event) => {
  const input = event.target as HTMLInputElement
  const formatted = formatCpf(input.value)
  formData.value.cpf = formatted
  errors.value.cpf = ''
}

// Máscara de Telefone
const formatTelefone = (value: string): string => {
  const numbers = value.replace(/\D/g, '').substring(0, 11)
  if (numbers.length === 0) return ''
  if (numbers.length <= 2) return `(${numbers}`
  if (numbers.length <= 6) return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`
  if (numbers.length <= 10) return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 6)}-${numbers.slice(6)}`
  return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7)}`
}

const handleTelefoneInput = (event: Event) => {
  const input = event.target as HTMLInputElement
  const formatted = formatTelefone(input.value)
  formData.value.telefone = formatted
  errors.value.telefone = ''
}

// Validações
const validateNome = () => {
  const value = formData.value.nome.trim()
  
  if (!value) {
    errors.value.nome = 'Nome é obrigatório'
  } else if (value.length < 3) {
    errors.value.nome = 'Nome deve ter no mínimo 3 caracteres'
  } else {
    errors.value.nome = ''
  }
}

const validateCpf = () => {
  const numbers = formData.value.cpf.replace(/\D/g, '')
  
  if (!numbers) {
    errors.value.cpf = 'CPF é obrigatório'
  } else if (numbers.length !== 11) {
    errors.value.cpf = 'CPF deve ter 11 dígitos'
  } else {
    errors.value.cpf = ''
  }
}

const validateEmail = () => {
  const value = formData.value.email.trim()
  
  if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    errors.value.email = 'Email inválido'
  } else {
    errors.value.email = ''
  }
}

const validateTelefone = () => {
  const numbers = formData.value.telefone.replace(/\D/g, '')
  
  if (numbers && numbers.length < 10) {
    errors.value.telefone = 'Telefone deve ter no mínimo 10 dígitos'
  } else {
    errors.value.telefone = ''
  }
}

const handleClose = () => {
  resetForm()
  emit('close')
}

const handleConfirm = () => {
  // Validar todos os campos
  validateNome()
  validateCpf()
  validateEmail()
  validateTelefone()
  
  if (!isFormValid.value) {
    return
  }

  const data = {
    nome: formData.value.nome.trim(),
    cpf: formData.value.cpf.replace(/\D/g, ''), // Remove máscara para enviar ao banco
    email: formData.value.email.trim() || null,
    telefone: formData.value.telefone.replace(/\D/g, '') || null, // Remove máscara
    endereco: formData.value.endereco.trim() || null,
    ...(props.isEdicao && props.id && { id: props.id })
  }

  emit('save', data)
}

const resetForm = () => {
  formData.value = {
    nome: '',
    cpf: '',
    email: '',
    telefone: '',
    endereco: ''
  }
  errors.value = {
    nome: '',
    cpf: '',
    email: '',
    telefone: '',
    endereco: ''
  }
  isSaving.value = false
}

// Expor métodos para o componente pai
defineExpose({
  startSaving: () => { isSaving.value = true },
  stopSaving: () => { isSaving.value = false }
})

// Quando o modal abre em modo de edição, preencher com os dados recebidos
watch(() => props.isOpen, (newValue) => {
  console.log('ClienteModal - watch isOpen:', newValue)
  console.log('ClienteModal - props.isEdicao:', props.isEdicao)
  console.log('ClienteModal - props.clienteData:', props.clienteData)
  
  if (newValue && props.isEdicao && props.clienteData) {
    console.log('ClienteModal - Preenchendo formul\u00e1rio com:', props.clienteData)
    // Preencher formul\u00e1rio com os dados do cliente
    formData.value.nome = props.clienteData.nome || ''
    formData.value.cpf = formatCpf(props.clienteData.cpf || '')
    formData.value.email = props.clienteData.email || ''
    formData.value.telefone = formatTelefone(props.clienteData.telefone || '')
    formData.value.endereco = props.clienteData.endereco || ''
    console.log('ClienteModal - formData preenchido:', formData.value)
  } else if (!newValue) {
    console.log('ClienteModal - Resetando formul\u00e1rio')
    resetForm()
  }
})
</script>
