<template>
  <div 
    class="rounded-lg px-3 py-2 overflow-hidden cursor-pointer transition-all duration-200 flex flex-col shadow-sm border-l-4"
    :class="[corClasses.bg, corClasses.hover, corClasses.border, corClasses.shadow]"
    :style="{ position: 'absolute', top: `${posicaoTopAjustada}px`, left: '8px', right: '8px', height: `${alturaComMargem}px` }"
  >
    <div class="text-sm font-semibold truncate" :class="corClasses.titulo">
      {{ titulo }}
    </div>
    <div class="text-xs mt-0.5 truncate font-medium" :class="corClasses.horario">
      {{ horarioFormatado }}
    </div>
    <div v-if="mostrarDescricao && descricao" class="text-xs mt-1 line-clamp-2" :class="corClasses.descricao">
      {{ descricao }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

type TipoAgendamento = 'consulta' | 'retorno' | 'avaliacao' | 'terapia' | 'cirurgia' | 'reuniao' | 'exame'

interface Props {
  inicio: Date
  fim: Date
  titulo: string
  descricao?: string
  tipo?: TipoAgendamento  // Tipo do agendamento para definir cor
}

const props = withDefaults(defineProps<Props>(), {
  tipo: 'consulta'
})

// Altura de cada hora na régua (deve ser igual ao h-16 = 64px)
const ALTURA_POR_HORA = 64

// Horário de início da régua (8h)
const HORA_INICIO_REGUA = 8

// Calcula a posição top baseada no horário de início
const posicaoTop = computed(() => {
  const horaInicio = props.inicio.getHours()
  const minutoInicio = props.inicio.getMinutes()
  
  // Calcula quantas horas desde o início da régua (8h)
  const horasDesdeInicio = horaInicio - HORA_INICIO_REGUA
  const horasEmDecimal = horasDesdeInicio + (minutoInicio / 60)
  
  return horasEmDecimal * ALTURA_POR_HORA
})

// Posição ajustada com margem de respiro
const posicaoTopAjustada = computed(() => {
  return posicaoTop.value + 2 // 2px de margem superior para espaçamento
})

// Calcula a altura baseada na duração
const altura = computed(() => {
  const duracaoMs = props.fim.getTime() - props.inicio.getTime()
  const duracaoHoras = duracaoMs / (1000 * 60 * 60)
  
  return duracaoHoras * ALTURA_POR_HORA
})

// Altura com margem de respiro entre slots
const alturaComMargem = computed(() => {
  return altura.value - 4 // Remove 4px para criar espaço entre slots (2px top + 2px bottom)
})

// Define se deve mostrar a descrição (somente se tiver espaço suficiente)
const mostrarDescricao = computed(() => {
  // Para 1h (64px) - margem 4px = 60px
  // padding py-2 = 16px (8px top + 8px bottom)
  // título ~16px + horário ~16px + mt-0.5 ~2px = ~34px
  // Precisa de pelo menos 80px de altura total para mostrar descrição confortavelmente
  return altura.value >= 80
})

// Formata o horário para exibição
const horarioFormatado = computed(() => {
  const horaInicio = props.inicio.getHours().toString().padStart(2, '0')
  const minutoInicio = props.inicio.getMinutes().toString().padStart(2, '0')
  const horaFim = props.fim.getHours().toString().padStart(2, '0')
  const minutoFim = props.fim.getMinutes().toString().padStart(2, '0')
  
  return `${horaInicio}:${minutoInicio} - ${horaFim}:${minutoFim}`
})

// Define classes de cor baseadas no tipo de agendamento
const corClasses = computed(() => {
  const cores = {
    consulta: {
      bg: 'bg-blue-100',
      hover: 'hover:bg-blue-200',
      border: 'border-blue-400',
      shadow: 'hover:shadow-md',
      titulo: 'text-blue-900',
      horario: 'text-blue-700',
      descricao: 'text-blue-600'
    },
    retorno: {
      bg: 'bg-purple-100',
      hover: 'hover:bg-purple-200',
      border: 'border-purple-400',
      shadow: 'hover:shadow-md',
      titulo: 'text-purple-900',
      horario: 'text-purple-700',
      descricao: 'text-purple-600'
    },
    avaliacao: {
      bg: 'bg-emerald-100',
      hover: 'hover:bg-emerald-200',
      border: 'border-emerald-400',
      shadow: 'hover:shadow-md',
      titulo: 'text-emerald-900',
      horario: 'text-emerald-700',
      descricao: 'text-emerald-600'
    },
    terapia: {
      bg: 'bg-cyan-100',
      hover: 'hover:bg-cyan-200',
      border: 'border-cyan-400',
      shadow: 'hover:shadow-md',
      titulo: 'text-cyan-900',
      horario: 'text-cyan-700',
      descricao: 'text-cyan-600'
    },
    cirurgia: {
      bg: 'bg-rose-100',
      hover: 'hover:bg-rose-200',
      border: 'border-rose-400',
      shadow: 'hover:shadow-md',
      titulo: 'text-rose-900',
      horario: 'text-rose-700',
      descricao: 'text-rose-600'
    },
    reuniao: {
      bg: 'bg-amber-100',
      hover: 'hover:bg-amber-200',
      border: 'border-amber-400',
      shadow: 'hover:shadow-md',
      titulo: 'text-amber-900',
      horario: 'text-amber-700',
      descricao: 'text-amber-600'
    },
    exame: {
      bg: 'bg-indigo-100',
      hover: 'hover:bg-indigo-200',
      border: 'border-indigo-400',
      shadow: 'hover:shadow-md',
      titulo: 'text-indigo-900',
      horario: 'text-indigo-700',
      descricao: 'text-indigo-600'
    }
  }
  
  return cores[props.tipo] || cores.consulta
})
</script>
