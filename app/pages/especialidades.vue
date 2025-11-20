<template>
  <div class="p-8">
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-3xl font-bold text-neutral-900">Especialidades</h1>
      
      <BaseButton variant="primary" size="md" :disabled="!isAdmin">
        <PlusIcon class="w-5 h-5 mr-2" />
        Adicionar Especialidade
      </BaseButton>
    </div>
    
    <EspecialidadesTable 
      :especialidades="especialidades"
      :loading="loading"
      :error="error"
      :isAdmin="isAdmin"
    />
  </div>
</template>

<script setup lang="ts">
import { PlusIcon } from '@heroicons/vue/24/outline'

const userStore = useUserStore()
const { isAdmin } = storeToRefs(userStore)

const { especialidades, loading, error, fetchEspecialidades } = useEspecialidades()

onMounted(() => {
  fetchEspecialidades()
})

definePageMeta({
  layout: 'default'
})
</script>
