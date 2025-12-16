<template>
  <div class="flex flex-col h-full">
    <!-- Header - Navegação e Informações -->
    <div class="flex items-center px-6 py-6 mb-6 bg-white border-b border-neutral-200">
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
    
    <!-- Header de Dias + Corpo com Grid -->
    <div class="flex flex-col">
      <!-- Linha: Lista de Dias -->
      <ListaDias :diasSemana="agendamentoStore.diasSemana" />
      
      <!-- Corpo - Régua + Grid de Agendamentos -->
      <div class="flex overflow-auto" style="max-height: 960px;">
        <!-- Régua de Horários -->
        <ReguaHorarios />
        
        <!-- Grid de Agendamentos (7 colunas para os dias) -->
        <div class="flex-1 flex gap-1">
          <ItemAgendamento 
            v-for="(dia, index) in agendamentoStore.diasSemana" 
            :key="index" 
            :data="dia" 
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, watch } from 'vue'
import SemanaNavigator from './SemanaNavigator.vue'
import ProfissionalInfo from './ProfissionalInfo.vue'
import ListaDias from './ListaDias.vue'
import ReguaHorarios from './ReguaHorarios.vue'
import ItemAgendamento from './ItemAgendamento.vue'
import BaseButton from '../BaseButton.vue'
import { useAgendamentoStore } from '../../stores/useAgendamentoStore'
import { useUserStore } from '../../stores/useUserStore'
import { useProfissionais } from '../../composables/useProfissionais'

const agendamentoStore = useAgendamentoStore()
const userStore = useUserStore()
const { profissionais, fetchProfissionais } = useProfissionais()

// Inicializar profissional
onMounted(async () => {
  console.log('🔵 [AgendamentoManager] Iniciando...')
  
  await fetchProfissionais()
  console.log('🔵 [AgendamentoManager] Profissionais carregados:', profissionais.value)
  
  // Timeout para garantir que o profissional seja carregado
  setTimeout(() => {
    console.log('🔵 [AgendamentoManager] Definindo profissional...')
    console.log('🔵 [AgendamentoManager] UserStore profile:', userStore.profile)
    
    // Encontrar profissional do usuário logado
    const userId = userStore.profile?.id
    console.log('🔵 [AgendamentoManager] User ID:', userId)
    
    if (userId) {
      const profissional = profissionais.value.find(p => p.profile_id === userId)
      console.log('🔵 [AgendamentoManager] Profissional encontrado:', profissional)
      
      if (profissional) {
        console.log('✅ [AgendamentoManager] Setando profissional ID:', profissional.profissional_id)
        agendamentoStore.setProfissional(profissional.profissional_id)
      } else if (profissionais.value.length > 0 && profissionais.value[0]) {
        // Fallback: usar o primeiro profissional da lista
        console.log('⚠️ [AgendamentoManager] Usando primeiro profissional da lista:', profissionais.value[0].profissional_id)
        agendamentoStore.setProfissional(profissionais.value[0].profissional_id)
      } else {
        console.error('❌ [AgendamentoManager] Nenhum profissional disponível')
      }
    } else if (profissionais.value.length > 0 && profissionais.value[0]) {
      // Se não tiver usuário logado, usar o primeiro
      console.log('⚠️ [AgendamentoManager] Sem userId, usando primeiro profissional:', profissionais.value[0].profissional_id)
      agendamentoStore.setProfissional(profissionais.value[0].profissional_id)
    } else {
      console.error('❌ [AgendamentoManager] Sem userId e sem profissionais')
    }
  }, 100)
})

// Watch: Recarrega agendamentos quando o PROFISSIONAL muda
watch(
  () => agendamentoStore.profissionalId,
  async (novoProfissionalId) => {
    console.log('👁️ [Watch profissionalId] Mudou para:', novoProfissionalId)
    if (novoProfissionalId) {
      console.log('📅 [Watch profissionalId] Carregando agendamentos...')
      await agendamentoStore.carregarAgendamentosSemana()
      console.log('✅ [Watch profissionalId] Agendamentos carregados:', agendamentoStore.agendamentos.length)
    }
  }
)

// Watch: Recarrega agendamentos quando a SEMANA muda
watch(
  () => agendamentoStore.dataReferencia,
  async () => {
    if (agendamentoStore.profissionalId) {
      await agendamentoStore.carregarAgendamentosSemana()
    }
  }
)
</script>
