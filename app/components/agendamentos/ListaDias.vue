<template>
  <div class="h-14 flex items-center justify-around bg-purple-50 rounded-lg py-3">
    <DiaItem 
      v-for="(dia, index) in diasSemana" 
      :key="index" 
      :data="dia" 
    />
  </div>
</template>

<script setup lang="ts">
import DiaItem from './DiaItem.vue'

interface Props {
  diasSemana: Date[]
}

const props = defineProps<Props>()
</script>
