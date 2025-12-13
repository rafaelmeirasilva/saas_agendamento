<template>
  <div class="flex flex-col items-center justify-center gap-1">
    <span class="text-lg font-semibold text-neutral-900">
      {{ numeroDia }}
    </span>
    <span class="text-xs text-neutral-600 uppercase">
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
