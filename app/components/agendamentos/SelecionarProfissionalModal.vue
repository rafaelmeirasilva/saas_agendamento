<template>
  <BaseModal
    :isOpen="isOpen"
    title="Selecionar Profissional"
    size="md"
    :showFooter="false"
    @close="handleClose"
  >
    <div class="space-y-2">
      <button
        v-for="prof in profissionais"
        :key="prof.profissional_id"
        :class="[
          'w-full flex items-center gap-3 p-4 rounded-lg border-2 transition-all',
          profissionalSelecionado === prof.profissional_id
            ? 'border-blue-500 bg-blue-50'
            : 'border-neutral-200 bg-white hover:border-neutral-300 hover:bg-neutral-50'
        ]"
        @click="selecionarProfissional(prof.profissional_id)"
      >
        <!-- Avatar com iniciais -->
        <div 
          :class="[
            'flex items-center justify-center w-10 h-10 rounded-full text-white font-semibold',
            profissionalSelecionado === prof.profissional_id ? 'bg-blue-500' : 'bg-pink-500'
          ]"
        >
          {{ getIniciais(prof.profissional_nome) }}
        </div>
        
        <!-- Informações -->
        <div class="flex-1 text-left">
          <p class="font-semibold text-neutral-900">
            {{ prof.profissional_nome }}
          </p>
          <p class="text-sm text-neutral-600">
            {{ prof.especialidade || 'Sem especialidade' }}
          </p>
        </div>
        
        <!-- Check icon quando selecionado -->
        <div v-if="profissionalSelecionado === prof.profissional_id" class="text-blue-500">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>
      </button>
    </div>
  </BaseModal>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import BaseModal from '../BaseModal.vue'
import type { Profissional } from '../../../shared/types/Profissional'

interface Props {
  isOpen: boolean
  profissionais: Profissional[]
  profissionalAtualId: number | null
}

const props = defineProps<Props>()

const emit = defineEmits<{
  close: []
  select: [profissionalId: number]
}>()

const profissionalSelecionado = ref<number | null>(props.profissionalAtualId)

const getIniciais = (nome: string): string => {
  if (!nome) return '?'
  
  const partes = nome.trim().split(' ').filter(p => p.length > 0)
  if (partes.length === 0) return '?'
  if (partes.length === 1) {
    return partes[0]!.charAt(0).toUpperCase()
  }
  
  return (partes[0]!.charAt(0) + partes[partes.length - 1]!.charAt(0)).toUpperCase()
}

const selecionarProfissional = (profissionalId: number) => {
  console.log('🖱️ [SelecionarProfissionalModal] Profissional selecionado:', profissionalId)
  profissionalSelecionado.value = profissionalId
  emit('select', profissionalId)
  handleClose()
}

const handleClose = () => {
  emit('close')
}
</script>
