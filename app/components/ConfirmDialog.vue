<template>
  <BaseModal
    :isOpen="isOpen"
    :title="title"
    size="sm"
    :confirmText="confirmText"
    :cancelText="cancelText"
    confirmVariant="danger"
    :loading="loading"
    @close="handleCancel"
    @confirm="handleConfirm"
    @cancel="handleCancel"
  >
    <p class="text-neutral-600">{{ message }}</p>
  </BaseModal>
</template>

<script setup lang="ts">
interface Props {
  isOpen: boolean
  title?: string
  message: string
  loading?: boolean
  confirmText?: string
  cancelText?: string
}

const props = withDefaults(defineProps<Props>(), {
  title: 'Confirmar ação',
  loading: false,
  confirmText: 'Confirmar',
  cancelText: 'Cancelar'
})

const emit = defineEmits<{
  close: []
  confirm: []
  cancel: []
}>()

const handleConfirm = () => {
  emit('confirm')
}

const handleCancel = () => {
  emit('cancel')
  emit('close')
}
</script>
