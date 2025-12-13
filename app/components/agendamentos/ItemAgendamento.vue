<template>
  <div class="flex-1 border-r border-neutral-200 bg-white">
    <div class="h-full">
      <!-- Slots de agendamento serão listados aqui -->
      <div class="text-xs text-center text-neutral-400 p-2">
        {{ formatarData(data) }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  data: Date
}

const props = defineProps<Props>()

const formatarData = (data: Date) => {
  const dia = data.getDate().toString().padStart(2, '0')
  const mes = (data.getMonth() + 1).toString().padStart(2, '0')
  return `${dia}/${mes}`
}
</script>
