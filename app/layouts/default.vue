<template>
  <div class="flex h-screen overflow-hidden">
    <!-- Sidebar -->
    <AppSidebar />
    
    <!-- Main Content -->
    <main class="flex-1 overflow-y-auto bg-neutral-50">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
</script>
