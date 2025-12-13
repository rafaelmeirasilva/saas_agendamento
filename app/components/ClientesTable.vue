<template>
  <div class="bg-white rounded-lg shadow">
    <div v-if="loading" class="p-8 text-center text-neutral-600">
      Carregando clientes...
    </div>

    <div v-else-if="error" class="p-8 text-center text-error-600">
      {{ error }}
    </div>

    <div v-else-if="clientes.length === 0" class="p-8 text-center text-neutral-600">
      Nenhum cliente cadastrado.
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
            CPF
          </th>
          <th class="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
            Email
          </th>
          <th class="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
            Telefone
          </th>
          <th class="px-6 py-3 text-right text-xs font-medium text-neutral-500 uppercase tracking-wider">
            Ações
          </th>
        </tr>
      </thead>
      <tbody class="divide-y divide-neutral-200">
        <tr v-for="cliente in clientes" :key="cliente.id" class="hover:bg-neutral-50">
          <td class="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">
            {{ cliente.id }}
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">
            {{ cliente.nome }}
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">
            {{ cliente.cpf }}
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">
            {{ cliente.email }}
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">
            {{ cliente.telefone }}
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-right text-sm">
            <button 
              class="text-primary-600 hover:text-primary-700 mr-4"
              title="Editar"
              @click="handleEdit(cliente.id)"
            >
              <PencilIcon class="w-5 h-5" />
            </button>
            <button 
              class="text-error-600 hover:text-error-700"
              title="Excluir"
              @click="handleDelete(cliente.id)"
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
import type { Cliente } from '../../shared/types/Cliente'

interface Props {
  clientes: Cliente[]
  loading?: boolean
  error?: string | null
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  error: null
})

const emit = defineEmits<{
  edit: [cliente: Cliente]
  delete: [id: number]
}>()

const handleEdit = (id: number) => {
  const cliente = props.clientes.find(c => c.id === id)
  if (cliente) {
    emit('edit', cliente)
  }
}

const handleDelete = (id: number) => {
  emit('delete', id)
}
</script>
