<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    <Toaster 
      position="top-right" 
      richColors 
      :duration="4000"
      class="toast-container"
    />
  </div>
</template>

<script setup lang="ts">
import { Toaster } from 'vue-sonner'
</script>

<style>
.toast-container {
  z-index: 99999 !important;
}
</style>
