<template>
  <div class="flex flex-col h-full">
    <!-- Header - Agendamentos -->
    <div class="flex flex-col bg-white border-b border-neutral-200 py-4">
      <!-- Linha 1: Navegador, Info Profissional e Botão -->
      <div class="flex items-center px-6 mb-4">
        <!-- Esquerda: Navegador de Semana -->
        <div class="flex-1 flex justify-start">
          <SemanaNavigator />
        </div>
        
        <!-- Centro: Informações do Profissional -->
        <div class="flex-shrink-0">
          <ProfissionalInfo />
        </div>
        
        <!-- Direita: Botão Novo -->
        <div class="flex-1 flex justify-end">
          <BaseButton variant="primary" size="md">
            Novo
          </BaseButton>
        </div>
      </div>
      
      <!-- Linha 2: Lista de Dias -->
      <div>
        <ListaDias :diasSemana="agendamentoStore.diasSemana" />
      </div>
    </div>
    
    <!-- Corpo - Conteúdo Principal -->
    <div class="flex-1 flex bg-white overflow-auto">
      <!-- Régua de Horários -->
      <ReguaHorarios />
      
      <!-- Grid de Agendamentos (7 colunas para os dias) -->
      <div class="flex-1 flex">
        <ItemAgendamento 
          v-for="(dia, index) in agendamentoStore.diasSemana" 
          :key="index" 
          :data="dia" 
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import SemanaNavigator from './SemanaNavigator.vue'
import ProfissionalInfo from './ProfissionalInfo.vue'
import ListaDias from './ListaDias.vue'
import ReguaHorarios from './ReguaHorarios.vue'
import ItemAgendamento from './ItemAgendamento.vue'
import BaseButton from '../BaseButton.vue'
import { useAgendamentoStore } from '../../stores/useAgendamentoStore'

const agendamentoStore = useAgendamentoStore()
</script>
