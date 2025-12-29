<template>
  <div 
    class="rounded-lg px-3 py-2 overflow-hidden cursor-pointer transition-all duration-200 flex flex-col shadow-sm hover:shadow-md hover:scale-[1.02]"
    :style="{ 
      position: 'absolute', 
      top: `${posicaoTopAjustada}px`, 
      left: '8px', 
      right: '8px', 
      height: `${alturaComMargem}px`,
      backgroundColor: cor,
      color: corTexto
    }"
    @click="handleClick"
  >
    <div class="text-sm font-semibold truncate">
      {{ titulo }}
    </div>
    <div class="text-xs mt-0.5 truncate font-medium opacity-90">
      {{ horarioFormatado }}
    </div>
    <div v-if="mostrarDescricao && descricao" class="text-xs mt-1 line-clamp-2 opacity-80">
      {{ descricao }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  inicio: Date
  fim: Date
  titulo: string
  descricao?: string
  cor?: string  // Cor em hexadecimal
}

const props = withDefaults(defineProps<Props>(), {
  cor: '#DBE9FE'
})

const emit = defineEmits<{
  click: []
}>()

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

// Calcular cor do texto baseada no brilho da cor de fundo
const corTexto = computed(() => {
  // Converter hex para RGB
  const hex = props.cor.replace('#', '')
  const r = parseInt(hex.substring(0, 2), 16)
  const g = parseInt(hex.substring(2, 4), 16)
  const b = parseInt(hex.substring(4, 6), 16)
  
  // Calcular luminosidade (fórmula padrão)
  const luminosidade = (0.299 * r + 0.587 * g + 0.114 * b) / 255

// Handler de click
const handleClick = () => {
  console.log('🖱️ [SlotAgendamento] Slot clicado')
  emit('click')
}
  
  // Se cor for clara, usar texto escuro; se escura, usar texto claro
  return luminosidade > 0.5 ? '#1f2937' : '#ffffff'
})
</script>
