<template>
  <div class="space-y-3">
    <!-- Loading State -->
    <div v-if="loading" class="flex items-center justify-center py-12">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="bg-red-50 border border-red-200 rounded-lg p-4">
      <p class="text-red-800">{{ error }}</p>
    </div>

    <!-- Empty State -->
    <div v-else-if="agendamentosFiltrados.length === 0" class="bg-white rounded-lg border border-neutral-200 p-12 text-center">
      <p class="text-neutral-500 text-lg">
        {{ agendamentos.length === 0 ? 'Nenhum agendamento encontrado' : 'Nenhum agendamento corresponde aos filtros selecionados' }}
      </p>
    </div>

    <!-- Lista de Agendamentos -->
    <div v-else class="space-y-2">
      <CardAgendamento
        v-for="agendamento in agendamentosFiltrados"
        :key="agendamento.agendamento_id"
        :agendamento="agendamento"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useAgendamentos } from '../../composables/useAgendamentos'
import CardAgendamento from './CardAgendamento.vue'
import type { AgendamentoCompleto } from '../../../shared/types/AgendamentoCompleto'

interface Props {
  clienteId?: number
  profissionalId?: number
}

const props = defineProps<Props>()

const { fetchRelatorioAgendamentos } = useAgendamentos()

const agendamentos = ref<AgendamentoCompleto[]>([])
const loading = ref(false)
const error = ref<string | null>(null)

// Computed para aplicar filtros no front-end
const agendamentosFiltrados = computed(() => {
  let resultado = [...agendamentos.value]
  
  // Filtro de cliente
  if (props.clienteId) {
    resultado = resultado.filter(ag => ag.cliente_id === props.clienteId)
  }
  
  // Filtro de profissional
  if (props.profissionalId) {
    resultado = resultado.filter(ag => ag.profissional_id === props.profissionalId)
  }
  
  return resultado
})

const carregarAgendamentos = async () => {
  try {
    loading.value = true
    error.value = null
    
    console.log('📊 [ListaAgendamentos] Carregando relatório...')
    
    const resultado = await fetchRelatorioAgendamentos()
    
    // Ordenar do mais recente para o mais antigo
    agendamentos.value = resultado.sort((a, b) => {
      const dataA = new Date(a.data || '').getTime()
      const dataB = new Date(b.data || '').getTime()
      return dataB - dataA // Mais recente primeiro
    })
    
    console.log('✅ [ListaAgendamentos] Agendamentos carregados:', resultado.length)
    console.log('🔍 [ListaAgendamentos] Agendamentos filtrados:', agendamentosFiltrados.value.length)
  } catch (err: any) {
    error.value = err.message || 'Erro ao carregar agendamentos'
    console.error('❌ [ListaAgendamentos] Erro:', err)
  } finally {
    loading.value = false
  }
}

// Watch para logar mudanças de filtro
watch([() => props.clienteId, () => props.profissionalId], ([novoClienteId, novoProfissionalId]) => {
  console.log('🔍 [ListaAgendamentos] Filtros alterados:', {
    clienteId: novoClienteId,
    profissionalId: novoProfissionalId,
    resultados: agendamentosFiltrados.value.length
  })
})

onMounted(() => {
  carregarAgendamentos()
})
</script>
