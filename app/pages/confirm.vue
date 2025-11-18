<template>
  <div id="confirm-page" class="min-h-screen bg-neutral-50 flex items-center justify-center p-8">
    <div class="max-w-md w-full bg-white rounded-xl shadow-lg p-8 text-center">
      <div class="mb-6">
        <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <ArrowPathIcon class="w-8 h-8 text-primary-600 animate-spin" />
        </div>
        <h1 class="text-2xl font-bold text-neutral-900 mb-2">
          Confirmando login...
        </h1>
        <p class="text-neutral-600">
          Aguarde enquanto finalizamos seu acesso
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ArrowPathIcon } from '@heroicons/vue/24/outline'

const user = useSupabaseUser()

watch(user, () => {
  if (user.value) {
    navigateTo('/')
  }
}, { immediate: true })
</script>
