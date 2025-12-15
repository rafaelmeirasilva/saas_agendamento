<template>
  <div class="flex items-center">
    <!-- Espaçador à esquerda (mesma largura da régua) -->
    <div class="w-20 flex-shrink-0"></div>
    
    <!-- Dias da semana -->
    <div class="flex-1 flex gap-1">
      <DiaItem 
        v-for="(dia, index) in diasSemana" 
        :key="index" 
        :data="dia"
        class="flex-1" 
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
