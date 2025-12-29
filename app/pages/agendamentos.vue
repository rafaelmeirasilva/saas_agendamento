<template>
  <div class="p-8">
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-3xl font-bold text-neutral-900">Agendamentos</h1>
    </div>
    
    <!-- Filtros Melhorados -->
    <div class="bg-white rounded-xl border border-neutral-200 shadow-sm p-6 mb-6">
      <div class="flex items-center justify-end mb-4">
        <button
          v-if="clienteSelecionado || profissionalSelecionado"
          type="button"
          class="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1.5 transition-colors"
          @click="limparFiltros"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
          Limpar Filtros
        </button>
      </div>
      
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <!-- Filtro de Cliente com Busca -->
        <div class="relative" ref="refCliente">
          <div class="relative">
            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg class="h-5 w-5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <input
              v-model="buscaCliente"
              type="text"
              placeholder="Buscar por nome, CPF ou e-mail..."
              class="w-full pl-10 pr-10 py-2.5 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              @focus="abrirDropdownCliente"
              @input="abrirDropdownCliente"
            />
            <button
              v-if="buscaCliente"
              type="button"
              class="absolute inset-y-0 right-0 pr-3 flex items-center text-neutral-400 hover:text-neutral-600"
              @click.stop="limparCliente"
            >
              <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <!-- Dropdown de Clientes -->
          <div
            v-if="mostrarDropdownCliente && clientesFiltrados.length > 0"
            class="absolute z-10 mt-1 w-full bg-white border border-neutral-200 rounded-lg shadow-lg max-h-60 overflow-auto"
          >
            <button
              v-for="cliente in clientesFiltrados"
              :key="cliente.id"
              type="button"
              class="w-full px-4 py-3 text-left hover:bg-primary-50 transition-colors flex items-start gap-3 border-b border-neutral-100 last:border-0"
              @click.stop="selecionarCliente(cliente)"
            >
              <div class="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600 text-xs font-semibold flex-shrink-0">
                {{ getIniciais(cliente.nome) }}
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium text-neutral-900 truncate">{{ cliente.nome }}</p>
                <p class="text-xs text-neutral-500 truncate">{{ cliente.cpf }}{{ cliente.email ? ` • ${cliente.email}` : '' }}</p>
              </div>
            </button>
          </div>
        </div>

        <!-- Filtro de Profissional com Busca -->
        <div class="relative" ref="refProfissional">
          <div class="relative">
            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg class="h-5 w-5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <input
              v-model="buscaProfissional"
              type="text"
              placeholder="Buscar por nome ou especialidade..."
              class="w-full pl-10 pr-10 py-2.5 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              @focus="abrirDropdownProfissional"
              @input="abrirDropdownProfissional"
            />
            <button
              v-if="buscaProfissional"
              type="button"
              class="absolute inset-y-0 right-0 pr-3 flex items-center text-neutral-400 hover:text-neutral-600"
              @click.stop="limparProfissional"
            >
              <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <!-- Dropdown de Profissionais -->
          <div
            v-if="mostrarDropdownProfissional && profissionaisFiltrados.length > 0"
            class="absolute z-10 mt-1 w-full bg-white border border-neutral-200 rounded-lg shadow-lg max-h-60 overflow-auto"
          >
            <button
              v-for="prof in profissionaisFiltrados"
              :key="prof.profissional_id"
              type="button"
              class="w-full px-4 py-3 text-left hover:bg-primary-50 transition-colors flex items-start gap-3 border-b border-neutral-100 last:border-0"
              @click.stop="selecionarProfissional(prof)"
            >
              <div class="flex items-center justify-center w-8 h-8 rounded-full bg-pink-100 text-pink-600 text-xs font-semibold flex-shrink-0">
                {{ getIniciais(prof.profissional_nome) }}
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium text-neutral-900 truncate">{{ prof.profissional_nome }}</p>
                <p class="text-xs text-neutral-500 truncate">{{ prof.especialidade || 'Sem especialidade' }}</p>
              </div>
            </button>
          </div>
        </div>
      </div>
      
      <!-- Tags dos filtros ativos -->
      <div v-if="clienteSelecionado || profissionalSelecionado" class="flex flex-wrap gap-2 mt-4 pt-4 border-t border-neutral-200">
        <span
          v-if="clienteSelecionado"
          class="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          {{ clienteSelecionadoNome }}
          <button type="button" @click="limparCliente" class="hover:text-blue-900">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </span>
        
        <span
          v-if="profissionalSelecionado"
          class="inline-flex items-center gap-2 px-3 py-1.5 bg-pink-50 text-pink-700 rounded-lg text-sm font-medium"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          {{ profissionalSelecionadoNome }}
          <button type="button" @click="limparProfissional" class="hover:text-pink-900">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </span>
      </div>
    </div>
    
    <ListaAgendamentos 
      :clienteId="clienteSelecionado"
      :profissionalId="profissionalSelecionado"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import ListaAgendamentos from '../components/agendamentos/ListaAgendamentos.vue'
import { useClientes } from '../composables/useClientes'
import { useProfissionais } from '../composables/useProfissionais'
import type { Cliente } from '../../shared/types/Cliente'
import type { Profissional } from '../../shared/types/Profissional'

const { clientes, fetchClientes } = useClientes()
const { profissionais, fetchProfissionais } = useProfissionais()

const clienteSelecionado = ref<number | undefined>(undefined)
const profissionalSelecionado = ref<number | undefined>(undefined)
const buscaCliente = ref('')
const buscaProfissional = ref('')
const mostrarDropdownCliente = ref(false)
const mostrarDropdownProfissional = ref(false)

const refCliente = ref<HTMLElement | null>(null)
const refProfissional = ref<HTMLElement | null>(null)

// Nomes dos selecionados para exibir nas tags
const clienteSelecionadoNome = computed(() => {
  const cliente = clientes.value.find(c => c.id === clienteSelecionado.value)
  return cliente?.nome || ''
})

const profissionalSelecionadoNome = computed(() => {
  const prof = profissionais.value.find(p => p.profissional_id === profissionalSelecionado.value)
  return prof?.profissional_nome || ''
})

// Filtro de clientes baseado na busca
const clientesFiltrados = computed(() => {
  const busca = buscaCliente.value.toLowerCase().trim()
  if (!busca) return clientes.value
  
  return clientes.value.filter(cliente => 
    cliente.nome.toLowerCase().includes(busca) ||
    cliente.cpf.includes(busca) ||
    (cliente.email && cliente.email.toLowerCase().includes(busca))
  )
})

// Filtro de profissionais baseado na busca
const profissionaisFiltrados = computed(() => {
  const busca = buscaProfissional.value.toLowerCase().trim()
  if (!busca) return profissionais.value
  
  return profissionais.value.filter(prof => 
    prof.profissional_nome.toLowerCase().includes(busca) ||
    (prof.especialidade && prof.especialidade.toLowerCase().includes(busca))
  )
})

const getIniciais = (nome: string | null): string => {
  if (!nome) return '?'
  
  const partes = nome.trim().split(' ').filter(p => p.length > 0)
  if (partes.length === 0) return '?'
  if (partes.length === 1) {
    return partes[0]!.charAt(0).toUpperCase()
  }
  
  return (partes[0]!.charAt(0) + partes[partes.length - 1]!.charAt(0)).toUpperCase()
}

const abrirDropdownCliente = () => {
  mostrarDropdownCliente.value = true
}

const abrirDropdownProfissional = () => {
  mostrarDropdownProfissional.value = true
}

const selecionarCliente = (cliente: Cliente) => {
  clienteSelecionado.value = cliente.id
  buscaCliente.value = cliente.nome
  mostrarDropdownCliente.value = false
  console.log('🔍 [Filtros] Cliente selecionado:', cliente.nome)
}

const selecionarProfissional = (prof: Profissional) => {
  profissionalSelecionado.value = prof.profissional_id
  buscaProfissional.value = prof.profissional_nome
  mostrarDropdownProfissional.value = false
  console.log('🔍 [Filtros] Profissional selecionado:', prof.profissional_nome)
}

const limparCliente = () => {
  clienteSelecionado.value = undefined
  buscaCliente.value = ''
  mostrarDropdownCliente.value = false
}

const limparProfissional = () => {
  profissionalSelecionado.value = undefined
  buscaProfissional.value = ''
  mostrarDropdownProfissional.value = false
}

const limparFiltros = () => {
  limparCliente()
  limparProfissional()
  console.log('🗑️ [Filtros] Todos os filtros limpos')
}

// Fechar dropdowns ao clicar fora
const handleClickOutside = (event: MouseEvent) => {
  if (refCliente.value && !refCliente.value.contains(event.target as Node)) {
    mostrarDropdownCliente.value = false
  }
  if (refProfissional.value && !refProfissional.value.contains(event.target as Node)) {
    mostrarDropdownProfissional.value = false
  }
}

// Buscar dados em segundo plano
onMounted(async () => {
  console.log('📊 [Agendamentos] Carregando dados de clientes e profissionais...')
  await Promise.all([
    fetchClientes(),
    fetchProfissionais()
  ])
  console.log('✅ [Agendamentos] Dados carregados')
  
  // Adicionar listener para fechar dropdowns
  document.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
})

definePageMeta({
  layout: 'default'
})
</script>
