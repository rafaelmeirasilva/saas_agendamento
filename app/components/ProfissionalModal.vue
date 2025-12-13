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
      <BaseSelect
        id="profissional-perfil"
        v-model="formData.profile_id"
        label="Selecionar Usuário (Perfil)"
        placeholder="Escolha um usuário..."
        :options="perfilOptions"
        required
        :error="errors.profile_id"
        :disabled="isSaving"
        @blur="validateProfileId"
      />

      <BaseSelect
        id="profissional-especialidade"
        v-model="formData.especialidade_id"
        label="Selecionar Especialidade"
        placeholder="Escolha uma especialidade..."
        :options="especialidadeOptions"
        required
        :error="errors.especialidade_id"
        :disabled="isSaving"
        @blur="validateEspecialidadeId"
      />
    </form>
  </BaseModal>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick } from 'vue'
import type { Perfil } from '../../shared/types/Perfil'
import type { Especialidade } from '../../shared/types/Especialidade'
import type { Profissional } from '../../shared/types/Profissional'

interface Props {
  isOpen: boolean
  isEdicao?: boolean
  id?: number
  perfis: Perfil[]
  especialidades: Especialidade[]
  profissionalData?: Profissional | null
}

const props = withDefaults(defineProps<Props>(), {
  isEdicao: false,
  id: undefined,
  profissionalData: null
})

const emit = defineEmits<{
  close: []
  save: [data: { id?: number; profile_id: number; especialidade_id: number }]
}>()

const formData = ref({
  profile_id: '',
  especialidade_id: ''
})

const errors = ref({
  profile_id: '',
  especialidade_id: ''
})

const isSaving = ref(false)

const modalTitle = computed(() => {
  return props.isEdicao ? 'Editar Profissional' : 'Novo Profissional'
})

const confirmText = computed(() => {
  return props.isEdicao ? 'Salvar' : 'Criar'
})

const perfilOptions = computed(() => {
  return props.perfis.map(perfil => ({
    value: perfil.id,
    label: perfil.nome
  }))
})

const especialidadeOptions = computed(() => {
  return props.especialidades.map(esp => ({
    value: esp.id,
    label: esp.especialidade || ''
  }))
})

const isFormValid = computed(() => {
  return formData.value.profile_id !== '' && formData.value.especialidade_id !== ''
})

const validateProfileId = () => {
  if (!formData.value.profile_id) {
    errors.value.profile_id = 'Selecione um usuário'
  } else {
    errors.value.profile_id = ''
  }
}

const validateEspecialidadeId = () => {
  if (!formData.value.especialidade_id) {
    errors.value.especialidade_id = 'Selecione uma especialidade'
  } else {
    errors.value.especialidade_id = ''
  }
}

const handleClose = () => {
  resetForm()
  emit('close')
}

const handleConfirm = () => {
  validateProfileId()
  validateEspecialidadeId()
  
  if (!isFormValid.value) {
    return
  }

  const data = {
    profile_id: Number(formData.value.profile_id),
    especialidade_id: Number(formData.value.especialidade_id),
    ...(props.isEdicao && props.id && { id: props.id })
  }

  // Apenas emite o save, não fecha o modal (a página controla o fechamento)
  emit('save', data)
}

const resetForm = () => {
  formData.value = {
    profile_id: '',
    especialidade_id: ''
  }
  errors.value = {
    profile_id: '',
    especialidade_id: ''
  }
  isSaving.value = false
}

// Expor métodos para o componente pai
defineExpose({
  startSaving: () => { isSaving.value = true },
  stopSaving: () => { isSaving.value = false }
})

// Quando o modal abre em modo de edição, carregar os dados
watch(() => props.isOpen, (newValue) => {
  console.log('Modal isOpen changed:', newValue)
  if (newValue && props.isEdicao && props.profissionalData) {
    console.log('Carregar dados do profissional:', props.profissionalData)
    
    // Preencher o formulário com os dados do profissional
    formData.value.profile_id = String(props.profissionalData.profile_id)
    formData.value.especialidade_id = String(props.profissionalData.especialidade_id)
    
    console.log('✅ Formulário preenchido:', formData.value)
  } else if (!newValue) {
    console.log('Resetando formulário')
    resetForm()
  }
})
</script>
