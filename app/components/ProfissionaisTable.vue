<template>
  <div class="bg-white rounded-lg shadow">
    <div v-if="loading" class="p-8 text-center text-neutral-600">
      Carregando profissionais...
    </div>

    <div v-else-if="error" class="p-8 text-center text-error-600">
      {{ error }}
    </div>

    <div v-else-if="profissionais.length === 0" class="p-8 text-center text-neutral-600">
      Nenhum profissional cadastrado.
    </div>

    <table v-else class="w-full">
      <thead>
        <tr class="border-b border-neutral-200">
          <th class="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
            ID
          </th>
          <th class="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
            Nome
          </th>
          <th class="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
            Especialidade
          </th>
          <th class="px-6 py-3 text-right text-xs font-medium text-neutral-500 uppercase tracking-wider">
            Ações
          </th>
        </tr>
      </thead>
      <tbody class="divide-y divide-neutral-200">
        <tr v-for="profissional in profissionais" :key="profissional.profissional_id" class="hover:bg-neutral-50">
          <td class="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">
            {{ profissional.profissional_id }}
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">
            {{ profissional.profissional_nome }}
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">
            {{ profissional.especialidade }}
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-right text-sm">
            <button 
              :disabled="!isAdmin"
              class="text-primary-600 hover:text-primary-700 mr-4 disabled:opacity-40 disabled:cursor-not-allowed"
              title="Editar"
              @click="handleEdit(profissional.profissional_id)"
            >
              <PencilIcon class="w-5 h-5" />
            </button>
            <button 
              :disabled="!isAdmin"
              class="text-error-600 hover:text-error-700 disabled:opacity-40 disabled:cursor-not-allowed"
              title="Excluir"
              @click="handleDelete(profissional.profissional_id)"
            >
              <TrashIcon class="w-5 h-5" />
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { PencilIcon, TrashIcon } from '@heroicons/vue/24/outline'

interface Props {
  profissionais: any[]
  loading?: boolean
  error?: string | null
  isAdmin?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  error: null,
  isAdmin: false
})

const emit = defineEmits<{
  edit: [id: number]
  delete: [id: number]
}>()

const handleEdit = (id: number) => {
  emit('edit', id)
}

const handleDelete = (id: number) => {
  emit('delete', id)
}
</script>
