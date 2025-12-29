<template>
  <div class="space-y-2">
    <label v-if="label" :for="id" class="block text-sm font-medium text-neutral-700">
      {{ label }}
      <span v-if="required" class="text-error-600">*</span>
    </label>
    
    <select
      :id="id"
      v-model="internalValue"
      :disabled="disabled"
      :required="required"
      class="w-full px-4 py-2 border rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:bg-neutral-100 disabled:cursor-not-allowed"
      :class="[
        error ? 'border-error-500 focus:border-error-500 focus:ring-error-500' : 'border-neutral-300 focus:border-primary-500'
      ]"
    >
      <option value="" disabled>{{ placeholder }}</option>
      <option 
        v-for="option in options" 
        :key="option.value" 
        :value="option.value"
        :disabled="option.disabled"
      >
        {{ option.label }}
      </option>
    </select>
    
    <p v-if="error" class="text-sm text-error-600">
      {{ error }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Option {
  value: string | number
  label: string
  disabled?: boolean
}

interface Props {
  id: string
  modelValue: string | number
  label?: string
  placeholder?: string
  options: Option[]
  required?: boolean
  disabled?: boolean
  error?: string
}

const props = withDefaults(defineProps<Props>(), {
  label: '',
  placeholder: 'Selecione...',
  required: false,
  disabled: false,
  error: ''
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
}>()

const internalValue = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})
</script>
