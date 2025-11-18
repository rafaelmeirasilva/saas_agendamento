<template>
  <div class="p-8">
    <h1 class="text-3xl font-bold text-neutral-900">Dashboard</h1>
    
    <div v-if="userStore.loading" class="mt-4 text-neutral-600">
      Carregando perfil...
    </div>
    
    <div v-else-if="userStore.profile" class="mt-4">
      <p class="text-lg text-neutral-700">
        Bem-vindo, <span class="font-semibold">{{ userStore.profile.nome || 'Usuário' }}</span>!
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
const userStore = useUserStore()

definePageMeta({
  layout: 'default'
})
</script>
