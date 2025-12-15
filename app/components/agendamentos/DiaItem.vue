<template>
  <div class="flex flex-col items-center justify-center gap-1 bg-white py-4 rounded-t-lg border-b-2 border-neutral-200">
    <span class="text-2xl font-bold text-neutral-900">
      {{ numeroDia }}
    </span>
    <span class="text-xs font-semibold text-neutral-500 uppercase tracking-wide">
      {{ diaSemanaAbreviado }}
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  data: Date
}

const props = defineProps<Props>()

const numeroDia = computed(() => {
  return props.data.getDate()
})

const diaSemanaAbreviado = computed(() => {
  const diasSemana = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb']
  return diasSemana[props.data.getDay()]
})
</script>
