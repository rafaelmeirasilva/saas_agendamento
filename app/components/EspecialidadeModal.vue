<template>
  <BaseModal
    :isOpen="isOpen"
    :title="modalTitle"
    size="md"
    :confirmText="confirmText"
    :confirmDisabled="!isFormValid"
    :loading="isSaving"
    @close="handleClose"
    @confirm="handleConfirm"
    @cancel="handleClose"
  >
    <form @submit.prevent="handleConfirm" class="space-y-4">
      <BaseInput
        id="especialidade-nome"
        v-model="formData.especialidade"
        label="Nome da Especialidade"
        placeholder="Ex: Cardiologia, Pediatria..."
        required
        :error="errors.especialidade"
        :disabled="isSaving"
        @blur="validateEspecialidade"
      />
    </form>
  </BaseModal>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'

interface Props {
  isOpen: boolean
  isEdicao?: boolean
  id?: number
}

const props = withDefaults(defineProps<Props>(), {
  isEdicao: false,
  id: undefined
})

const emit = defineEmits<{
  close: []
  save: [data: { id?: number; especialidade: string }]
}>()

const formData = ref({
  especialidade: ''
})

const errors = ref({
  especialidade: ''
})

const isSaving = ref(false)

const modalTitle = computed(() => {
  return props.isEdicao ? 'Editar Especialidade' : 'Nova Especialidade'
})

const confirmText = computed(() => {
  return props.isEdicao ? 'Salvar' : 'Criar'
})

const isFormValid = computed(() => {
  return formData.value.especialidade.trim().length >= 3
})

const validateEspecialidade = () => {
  const value = formData.value.especialidade.trim()
  
  if (!value) {
    errors.value.especialidade = 'Nome da especialidade é obrigatório'
  } else if (value.length < 3) {
    errors.value.especialidade = 'Nome deve ter no mínimo 3 caracteres'
  } else {
    errors.value.especialidade = ''
  }
}

const handleClose = () => {
  resetForm()
  emit('close')
}

const handleConfirm = () => {
  validateEspecialidade()
  
  if (!isFormValid.value) {
    return
  }

  const data = {
    especialidade: formData.value.especialidade.trim(),
    ...(props.isEdicao && props.id && { id: props.id })
  }

  // Apenas emite o save, não fecha o modal (a página controla o fechamento)
  emit('save', data)
}

const resetForm = () => {
  formData.value = {
    especialidade: ''
  }
  errors.value = {
    especialidade: ''
  }
  isSaving.value = false
}

// Expor métodos para o componente pai
defineExpose({
  startSaving: () => { isSaving.value = true },
  stopSaving: () => { isSaving.value = false }
})

// Quando o modal abre em modo de edição, carregar os dados
watch(() => props.isOpen, async (newValue) => {
  console.log('Modal isOpen changed:', newValue)
  if (newValue && props.isEdicao && props.id) {
    console.log('Carregar dados da especialidade ID:', props.id)
    try {
      const { getEspecialidadeById } = useEspecialidades()
      const data = await getEspecialidadeById(props.id)
      formData.value.especialidade = data.especialidade || ''
    } catch (err) {
      console.error('Erro ao carregar especialidade:', err)
    }
  } else if (!newValue) {
    console.log('Resetando formulário')
    resetForm()
  }
})
</script>
