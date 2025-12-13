<template>
  <div class="h-14 flex items-center rounded-lg py-3">
    <!-- Espaçador à esquerda (mesma largura da régua) -->
    <div class="w-20 flex-shrink-0"></div>
    
    <!-- Dias da semana -->
    <div class="flex-1 flex items-center justify-around">
      <DiaItem 
        v-for="(dia, index) in diasSemana" 
        :key="index" 
        :data="dia" 
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import DiaItem from './DiaItem.vue'

interface Props {
  diasSemana: Date[]
}

const props = defineProps<Props>()
</script>
