<template>
  <div 
    :class="[
      'bg-white rounded-lg border-2 transition-all duration-200',
      agendamento.cancelado 
        ? 'border-red-200 bg-red-50/30 hover:border-red-300' 
        : 'border-neutral-200 hover:border-neutral-300 hover:shadow-md'
    ]"
  >
    <div class="p-4 flex items-center gap-4">
      <!-- ID -->
      <div class="flex-shrink-0">
        <div class="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-neutral-100 text-neutral-700 font-semibold text-sm">
          #{{ agendamento.agendamento_id }}
        </div>
      </div>

      <!-- Data e Hora -->
      <div class="flex-shrink-0 w-36">
        <div class="flex items-center gap-1.5 text-sm font-semibold text-neutral-900">
          <svg class="w-4 h-4 text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          {{ formatarData(agendamento.data) }}
        </div>
        <div class="text-xs text-neutral-600 mt-1 ml-5">
          {{ formatarHorario(agendamento.hora_inicio, agendamento.hora_final) }}
        </div>
      </div>

      <!-- Título e Descrição -->
      <div class="flex-1 min-w-0">
        <div class="flex items-center gap-2">
          <div 
            class="w-2.5 h-2.5 rounded-full flex-shrink-0"
            :style="{ backgroundColor: agendamento.cor || '#DBE9FE' }"
          ></div>
          <h3 class="font-semibold text-neutral-900 text-sm truncate">
            {{ agendamento.titulo || 'Sem título' }}
          </h3>
        </div>
        <p v-if="agendamento.descricao" class="text-xs text-neutral-600 mt-0.5 line-clamp-1">
          {{ agendamento.descricao }}
        </p>
      </div>

      <!-- Cliente -->
      <div class="flex-shrink-0 w-48">
        <div class="flex items-center gap-2">
          <div class="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600 text-xs font-semibold">
            {{ getIniciais(agendamento.cliente_nome) }}
          </div>
          <div class="min-w-0 flex-1">
            <p class="text-sm font-medium text-neutral-900 truncate">
              {{ agendamento.cliente_nome || 'Sem cliente' }}
            </p>
            <p class="text-xs text-neutral-500 truncate">
              {{ formatarCPF(agendamento.cliente_cpf) }}
            </p>
          </div>
        </div>
      </div>

      <!-- Profissional -->
      <div class="flex-shrink-0 w-44">
        <div class="flex items-center gap-2">
          <div class="flex items-center justify-center w-8 h-8 rounded-full bg-pink-100 text-pink-600 text-xs font-semibold">
            {{ getIniciais(agendamento.profissional_nome) }}
          </div>
          <div class="min-w-0 flex-1">
            <p class="text-sm font-medium text-neutral-900 truncate">
              {{ agendamento.profissional_nome || 'Sem profissional' }}
            </p>
            <p class="text-xs text-neutral-500 truncate">
              {{ agendamento.especialidade || 'Sem especialidade' }}
            </p>
          </div>
        </div>
      </div>

      <!-- Status -->
      <div class="flex-shrink-0 w-24">
        <span 
          v-if="agendamento.cancelado"
          class="inline-flex items-center justify-center px-3 py-1.5 rounded-md text-xs font-semibold bg-red-100 text-red-700 border border-red-200"
        >
          Cancelado
        </span>
        <span 
          v-else-if="isAgendamentoPassado(agendamento.data, agendamento.hora_final)"
          class="inline-flex items-center justify-center px-3 py-1.5 rounded-md text-xs font-semibold bg-neutral-100 text-neutral-700 border border-neutral-200"
        >
          Concluído
        </span>
        <span 
          v-else
          class="inline-flex items-center justify-center px-3 py-1.5 rounded-md text-xs font-semibold bg-green-100 text-green-700 border border-green-200"
        >
          Ativo
        </span>
      </div>

      <!-- Ações -->
      <div class="flex-shrink-0">
        <button
          type="button"
          class="p-2 rounded-lg hover:bg-neutral-100 text-neutral-400 hover:text-neutral-600 transition-colors"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { AgendamentoCompleto } from '../../../shared/types/AgendamentoCompleto'

interface Props {
  agendamento: AgendamentoCompleto
}

const props = defineProps<Props>()

const formatarData = (data: string | null): string => {
  if (!data) return 'Sem data'
  
  try {
    const [ano, mes, dia] = data.split('-')
    return `${dia}/${mes}/${ano}`
  } catch {
    return 'Data inválida'
  }
}

const formatarCPF = (cpf: string | null): string => {
  if (!cpf) return 'Sem CPF'
  
  // Remove tudo que não é dígito
  const apenasNumeros = cpf.replace(/\D/g, '')
  
  // Formata: 000.000.000-00
  if (apenasNumeros.length === 11) {
    return apenasNumeros.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
  }
  
  return cpf
}

const formatarHorario = (horaInicio: string | null, horaFinal: string | null): string => {
  if (!horaInicio || !horaFinal) return 'Sem horário'
  
  // Remover timezone se houver (formato: HH:MM:SS-03:00 ou HH:MM:SS)
  const inicio = horaInicio.split('-')[0]?.substring(0, 5) || horaInicio.substring(0, 5)
  const fim = horaFinal.split('-')[0]?.substring(0, 5) || horaFinal.substring(0, 5)
  
  return `${inicio} - ${fim}`
}

const getIniciais = (nome: string | null): string => {
  if (!nome) return '?'
  
  const partes = nome.trim().split(' ').filter(p => p.length > 0)
  if (partes.length === 0) return '?'
  if (partes.length === 1) {
    return partes[0]!.charAt(0).toUpperCase()
  }
  
  return (partes[0]!.charAt(0) + partes[partes.length - 1]!.charAt(0)).toUpperCase()
}

const isAgendamentoPassado = (data: string | null, horaFinal: string | null): boolean => {
  if (!data || !horaFinal) return false
  
  try {
    const [ano, mes, dia] = data.split('-')
    const horaLimpa = horaFinal.split('-')[0] || horaFinal
    const [hora, minuto] = horaLimpa.split(':')
    
    const dataAgendamento = new Date(
      parseInt(ano!),
      parseInt(mes!) - 1,
      parseInt(dia!),
      parseInt(hora!),
      parseInt(minuto!)
    )
    
    return dataAgendamento < new Date()
  } catch {
    return false
  }
}
</script>
