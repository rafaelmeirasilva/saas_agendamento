<template>
  <div class="w-20 flex flex-col bg-neutral-50 border-r border-neutral-200">
    <div 
      v-for="hora in horas" 
      :key="hora"
      class="h-16 flex items-start justify-center pt-1 text-xs text-neutral-600 border-b border-neutral-100"
    >
      {{ hora }}
    </div>
  </div>
</template>

<script setup lang="ts">
const horas = ref([
  '08:00',
  '09:00',
  '10:00',
  '11:00',
  '12:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
  '18:00',
  '19:00',
  '20:00',
  '21:00',
  '22:00'
])
</script>
