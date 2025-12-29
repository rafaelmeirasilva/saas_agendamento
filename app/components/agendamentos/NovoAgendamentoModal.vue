<template>
  <BaseModal
    :isOpen="isOpen"
    title="Novo Agendamento"
    size="lg"
    :showCancelButton="true"
    :showConfirmButton="true"
    cancelText="Cancelar"
    confirmText="Salvar"
    :confirmDisabled="!isFormValid"
    @close="handleClose"
    @cancel="handleClose"
    @confirm="handleSave"
  >
    <form class="space-y-4" @submit.prevent="handleSave">
      <!-- Profissional (readonly) -->
      <div class="space-y-2">
        <label class="block text-sm font-medium text-neutral-700">
          Profissional
        </label>
        <div class="flex items-center gap-3 px-4 py-2 bg-neutral-50 border border-neutral-300 rounded-lg">
          <div class="flex items-center justify-center w-10 h-10 bg-primary-100 text-primary-600 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <div>
            <p class="text-sm font-medium text-neutral-900">
              {{ profissionalNome || 'Carregando...' }}
            </p>
            <p class="text-xs text-neutral-500">
              {{ profissionalEspecialidade || 'Sem especialidade' }}
            </p>
          </div>
        </div>
      </div>

      <!-- Cliente (Dropdown Pesquisável) -->
      <div class="space-y-2">
        <label for="cliente-search" class="block text-sm font-medium text-neutral-700">
          Cliente <span class="text-error-600">*</span>
        </label>
        
        <div class="relative">
          <input
            id="cliente-search"
            v-model="searchCliente"
            type="text"
            placeholder="Digite o nome, CPF ou e-mail do cliente"
            class="w-full px-4 py-2 border rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
            :class="[
              errors.clienteId ? 'border-error-500 focus:border-error-500 focus:ring-error-500' : 'border-neutral-300 focus:border-primary-500'
            ]"
            @focus="dropdownAberto = true"
            @blur="handleBlurDropdown"
          />
          
          <!-- Dropdown de Opções -->
          <div
            v-if="dropdownAberto && clientesFiltrados.length > 0"
            class="absolute z-10 w-full mt-1 bg-white border border-neutral-300 rounded-lg shadow-lg max-h-60 overflow-auto"
          >
            <button
              v-for="cliente in clientesFiltrados"
              :key="cliente.id"
              type="button"
              class="w-full px-4 py-2 text-left hover:bg-neutral-50 transition-colors border-b border-neutral-100 last:border-b-0"
              @mousedown.prevent="selecionarCliente(cliente)"
            >
              <p class="text-sm font-medium text-neutral-900">{{ cliente.nome }}</p>
              <p class="text-xs text-neutral-500">
                <span v-if="cliente.cpf">CPF: {{ cliente.cpf }}</span>
                <span v-if="cliente.cpf && cliente.email"> • </span>
                <span v-if="cliente.email">{{ cliente.email }}</span>
              </p>
            </button>
          </div>
          
          <!-- Nenhum resultado -->
          <div
            v-if="dropdownAberto && searchCliente && clientesFiltrados.length === 0"
            class="absolute z-10 w-full mt-1 bg-white border border-neutral-300 rounded-lg shadow-lg p-4"
          >
            <p class="text-sm text-neutral-500 text-center">Nenhum cliente encontrado</p>
          </div>
        </div>
        
        <p v-if="errors.clienteId" class="text-sm text-error-600">
          {{ errors.clienteId }}
        </p>
      </div>

      <!-- Link para cadastrar novo cliente -->
      <div class="text-sm">
        <span class="text-neutral-600">Não encontrou o cliente? </span>
        <NuxtLink
          to="/clientes"
          class="text-primary-600 hover:text-primary-700 font-medium"
          @click="handleClose"
        >
          Cadastrar novo cliente
        </NuxtLink>
      </div>

      <!-- Título -->
      <BaseInput
        id="titulo-input"
        v-model="formData.titulo"
        type="text"
        label="Título"
        placeholder="Ex: Consulta de rotina"
        :required="true"
        :error="errors.titulo"
      />

      <!-- Descrição -->
      <div class="space-y-2">
        <label for="descricao-input" class="block text-sm font-medium text-neutral-700">
          Descrição
        </label>
        <textarea
          id="descricao-input"
          v-model="formData.descricao"
          rows="3"
          class="w-full px-4 py-2 border border-neutral-300 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none"
          placeholder="Adicione observações ou detalhes sobre o agendamento"
        ></textarea>
      </div>

      <!-- Cor do Agendamento -->
      <div class="space-y-2">
        <label class="block text-sm font-medium text-neutral-700">
          Cor do Agendamento
        </label>
        <div class="flex items-center gap-3">
          <!-- Preview da cor selecionada -->
          <div 
            class="w-12 h-12 rounded-lg border-2 border-neutral-300 shadow-sm cursor-pointer transition-transform hover:scale-105"
            :style="{ backgroundColor: formData.cor }"
            @click="mostrarPaletaCores = !mostrarPaletaCores"
          ></div>
          
          <!-- Botão para abrir paleta -->
          <button
            type="button"
            class="px-4 py-2 text-sm font-medium text-neutral-700 bg-white border border-neutral-300 rounded-lg hover:bg-neutral-50 transition-colors"
            @click="mostrarPaletaCores = !mostrarPaletaCores"
          >
            {{ mostrarPaletaCores ? 'Fechar' : 'Escolher Cor' }}
          </button>
          
          <!-- Código hex da cor -->
          <span class="text-sm text-neutral-500 font-mono">{{ formData.cor }}</span>
        </div>
        
        <!-- Paleta de Cores -->
        <div v-if="mostrarPaletaCores" class="grid grid-cols-6 gap-2 p-4 bg-neutral-50 rounded-lg border border-neutral-200">
          <button
            v-for="cor in coresPredefinidas"
            :key="cor.valor"
            type="button"
            class="w-full aspect-square rounded-lg border-2 transition-all hover:scale-110 hover:shadow-md"
            :class="[
              formData.cor === cor.valor ? 'border-neutral-900 ring-2 ring-neutral-900 ring-offset-2' : 'border-neutral-300'
            ]"
            :style="{ backgroundColor: cor.valor }"
            :title="cor.nome"
            @click="selecionarCor(cor.valor)"
          >
            <!-- Checkmark para cor selecionada -->
            <svg
              v-if="formData.cor === cor.valor"
              xmlns="http://www.w3.org/2000/svg"
              class="w-6 h-6 mx-auto"
              :class="cor.textoClaro ? 'text-white' : 'text-neutral-900'"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="3"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Data (Dropdown) -->
      <BaseSelect
        id="data-select"
        v-model="formData.data"
        label="Data"
        placeholder="Selecione a data"
        :options="datasOptions"
        :required="true"
        :error="errors.data"
      />

      <!-- Horários (Hora Início e Hora Fim) -->
      <div class="grid grid-cols-2 gap-4">
        <!-- Hora Início -->
        <BaseSelect
          id="hora-inicio-select"
          v-model="formData.horaInicio"
          label="Hora Início"
          placeholder="Selecione"
          :options="horariosInicioOptions"
          :required="true"
          :disabled="!formData.data"
          :error="errors.horaInicio"
        />

        <!-- Hora Fim -->
        <BaseSelect
          id="hora-fim-select"
          v-model="formData.horaFim"
          label="Hora Fim"
          placeholder="Selecione"
          :options="horariosFinaisOptions"
          :required="true"
          :disabled="!formData.data || !formData.horaInicio"
          :error="errors.horaFim"
        />
      </div>

      <!-- Mensagem de ajuda para horários -->
      <p v-if="!formData.data" class="text-sm text-neutral-500">
        ℹ️ Selecione uma data para habilitar os campos de horário
      </p>
      <p v-else-if="formData.data && !formData.horaInicio" class="text-sm text-neutral-500">
        ℹ️ Selecione a hora de início para ver as opções de hora fim
      </p>
      <p v-else-if="agendamentosDoDia.length > 0" class="text-sm text-amber-600">
        ⚠️ Existem {{ agendamentosDoDia.length }} agendamento(s) neste dia. Horários ocupados estão marcados.
      </p>
    </form>
  </BaseModal>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import BaseModal from '../BaseModal.vue'
import BaseSelect from '../BaseSelect.vue'
import BaseInput from '../BaseInput.vue'
import type { Cliente } from '../../../shared/types/Cliente'
import type { Agendamento } from '../../../shared/types/Agendamento'

interface Props {
  isOpen: boolean
  profissionalId: number | null
  profissionalNome?: string
  profissionalEspecialidade?: string
  diasSemana: Date[]
  clientes: readonly Cliente[]
  agendamentos: Agendamento[]
}

const props = defineProps<Props>()

const emit = defineEmits<{
  close: []
  save: [data: {
    clienteId: string
    titulo: string
    descricao: string
    data: string
    horaInicio: string
    horaFim: string
    cor: string
    profissionalId: number
  }]
}>()

// Estado para pesquisa de cliente
const searchCliente = ref('')
const dropdownAberto = ref(false)
const clienteSelecionado = ref<Cliente | null>(null)

// Estado para paleta de cores
const mostrarPaletaCores = ref(false)

// Cores predefinidas
const coresPredefinidas = [
  { nome: 'Azul Claro', valor: '#DBE9FE', textoClaro: false },
  { nome: 'Roxo Claro', valor: '#E9D5FF', textoClaro: false },
  { nome: 'Verde Claro', valor: '#D1FAE5', textoClaro: false },
  { nome: 'Amarelo Claro', valor: '#FEF3C7', textoClaro: false },
  { nome: 'Rosa Claro', valor: '#FCE7F3', textoClaro: false },
  { nome: 'Cinza Claro', valor: '#F3F4F6', textoClaro: false },
  
  { nome: 'Azul', valor: '#93C5FD', textoClaro: false },
  { nome: 'Roxo', valor: '#C4B5FD', textoClaro: false },
  { nome: 'Verde', valor: '#6EE7B7', textoClaro: false },
  { nome: 'Amarelo', valor: '#FCD34D', textoClaro: false },
  { nome: 'Rosa', valor: '#F9A8D4', textoClaro: false },
  { nome: 'Cinza', valor: '#D1D5DB', textoClaro: false },
  
  { nome: 'Azul Escuro', valor: '#3B82F6', textoClaro: true },
  { nome: 'Roxo Escuro', valor: '#8B5CF6', textoClaro: true },
  { nome: 'Verde Escuro', valor: '#10B981', textoClaro: true },
  { nome: 'Laranja', valor: '#F59E0B', textoClaro: true },
  { nome: 'Vermelho', valor: '#EF4444', textoClaro: true },
  { nome: 'Cinza Escuro', valor: '#6B7280', textoClaro: true }
]

// Dados do formulário
const formData = ref({
  clienteId: '',
  titulo: '',
  descricao: '',
  data: '',
  horaInicio: '',
  horaFim: '',
  cor: '#DBE9FE'
})

// Erros de validação
const errors = ref({
  clienteId: '',
  titulo: '',
  data: '',
  horaInicio: '',
  horaFim: ''
})

// Resetar formulário quando o modal abrir
watch(() => props.isOpen, (isOpen) => {
  console.log('👁️ [NovoAgendamentoModal] Modal abriu:', isOpen)
  
  if (isOpen) {
    console.log('📦 [NovoAgendamentoModal] Clientes recebidos:', props.clientes.length)
    resetForm()
  }
})

// Filtrar clientes baseado na pesquisa
const clientesFiltrados = computed(() => {
  if (!searchCliente.value.trim()) {
    return props.clientes
  }
  
  const termo = searchCliente.value.toLowerCase().trim()
  
  return props.clientes.filter(cliente => {
    const nome = cliente.nome?.toLowerCase() || ''
    const cpf = cliente.cpf?.toLowerCase() || ''
    const email = cliente.email?.toLowerCase() || ''
    
    return nome.includes(termo) || cpf.includes(termo) || email.includes(termo)
  })
})

// Options para o dropdown de datas (dias da semana atual)
const datasOptions = computed(() => {
  return props.diasSemana.map(dia => {
    const dataFormatada = formatarDataParaString(dia)
    const diaSemanaNome = obterDiaSemana(dia)
    const diaFormatado = formatarDataParaExibicao(dia)
    
    return {
      value: dataFormatada,
      label: `${diaSemanaNome}, ${diaFormatado}`
    }
  })
})

// Filtrar agendamentos da data selecionada
const agendamentosDoDia = computed(() => {
  if (!formData.value.data) {
    return []
  }
  
  return props.agendamentos.filter(agendamento => {
    return agendamento.data === formData.value.data && !agendamento.cancelado
  })
})

// Verificar se um horário está disponível
const isHorarioDisponivel = (horario: string, tipo: 'inicio' | 'fim'): boolean => {
  if (!formData.value.data) return true
  
  // Converter horário para minutos desde meia-noite para facilitar comparações
  const horarioEmMinutos = converterHorarioParaMinutos(horario)
  
  // Se for hora fim, precisa ter hora início selecionada
  if (tipo === 'fim' && !formData.value.horaInicio) return true
  
  // Para cada agendamento do dia
  for (const agendamento of agendamentosDoDia.value) {
    if (!agendamento.hora_inicio || !agendamento.hora_final) continue
    
    const inicioExistente = converterHorarioParaMinutos(agendamento.hora_inicio)
    const fimExistente = converterHorarioParaMinutos(agendamento.hora_final)
    
    if (tipo === 'inicio') {
      // Para hora de início: não pode estar dentro de um agendamento existente
      // Também não pode ser igual ao início de outro agendamento
      if (horarioEmMinutos >= inicioExistente && horarioEmMinutos < fimExistente) {
        console.log('⚠️ [NovoAgendamentoModal] Hora início', horario, 'conflita com agendamento', agendamento.id)
        return false
      }
    } else if (tipo === 'fim') {
      // Para hora fim: verificar se o range (hora_inicio -> hora_fim) conflita
      const inicioSelecionado = converterHorarioParaMinutos(formData.value.horaInicio!)
      
      // Verificar se há sobreposição entre os ranges
      // Range A: [inicioSelecionado, horarioEmMinutos]
      // Range B: [inicioExistente, fimExistente]
      // Há conflito se: A.inicio < B.fim AND A.fim > B.inicio
      if (inicioSelecionado < fimExistente && horarioEmMinutos > inicioExistente) {
        console.log('⚠️ [NovoAgendamentoModal] Hora fim', horario, 'cria conflito com agendamento', agendamento.id)
        return false
      }
    }
  }
  
  return true
}

// Converter horário HH:MM ou HH:MM:SS para minutos desde meia-noite
const converterHorarioParaMinutos = (horario: string): number => {
  const partes = horario.split(':')
  const horas = parseInt(partes[0] || '0', 10)
  const minutos = parseInt(partes[1] || '0', 10)
  return horas * 60 + minutos
}

// Options para os dropdowns de horários (8h às 22h, a cada 30 minutos)
const horariosInicioOptions = computed(() => {
  const horarios: { value: string; label: string; disabled?: boolean }[] = []
  
  for (let hora = 8; hora <= 22; hora++) {
    for (let minuto = 0; minuto < 60; minuto += 30) {
      // Não adicionar 22:30
      if (hora === 22 && minuto === 30) break
      
      const horaStr = hora.toString().padStart(2, '0')
      const minutoStr = minuto.toString().padStart(2, '0')
      const horarioStr = `${horaStr}:${minutoStr}`
      
      // Verificar se o horário está disponível
      const disponivel = isHorarioDisponivel(horarioStr, 'inicio')
      
      horarios.push({
        value: horarioStr,
        label: disponivel ? horarioStr : `${horarioStr} (Ocupado)`,
        disabled: !disponivel
      })
    }
  }
  
  return horarios
})

const horariosFinaisOptions = computed(() => {
  const horarios: { value: string; label: string; disabled?: boolean }[] = []
  
  // Se não tem hora início, retornar vazio
  if (!formData.value.horaInicio) {
    return []
  }
  
  const inicioEmMinutos = converterHorarioParaMinutos(formData.value.horaInicio)
  
  for (let hora = 8; hora <= 22; hora++) {
    for (let minuto = 0; minuto < 60; minuto += 30) {
      // Não adicionar 22:30
      if (hora === 22 && minuto === 30) break
      
      const horaStr = hora.toString().padStart(2, '0')
      const minutoStr = minuto.toString().padStart(2, '0')
      const horarioStr = `${horaStr}:${minutoStr}`
      const horarioEmMinutos = converterHorarioParaMinutos(horarioStr)
      
      // Hora fim deve ser maior que hora início
      if (horarioEmMinutos <= inicioEmMinutos) {
        continue
      }
      
      // Verificar se o horário está disponível
      const disponivel = isHorarioDisponivel(horarioStr, 'fim')
      
      horarios.push({
        value: horarioStr,
        label: disponivel ? horarioStr : `${horarioStr} (Conflito)`,
        disabled: !disponivel
      })
    }
  }
  
  return horarios
})

// Validação do formulário
const isFormValid = computed(() => {
  return (
    formData.value.clienteId !== '' &&
    formData.value.titulo.trim() !== '' &&
    formData.value.data !== '' &&
    formData.value.horaInicio !== '' &&
    formData.value.horaFim !== '' &&
    props.profissionalId !== null
  )
})

// Funções auxiliares
const formatarDataParaString = (data: Date): string => {
  const ano = data.getFullYear()
  const mes = (data.getMonth() + 1).toString().padStart(2, '0')
  const dia = data.getDate().toString().padStart(2, '0')
  return `${ano}-${mes}-${dia}`
}

const formatarDataParaExibicao = (data: Date): string => {
  const dia = data.getDate().toString().padStart(2, '0')
  const mes = (data.getMonth() + 1).toString().padStart(2, '0')
  return `${dia}/${mes}`
}

const obterDiaSemana = (data: Date): string => {
  const diasSemana = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
  return diasSemana[data.getDay()] || 'Dom'
}

// Selecionar cliente do dropdown
const selecionarCliente = (cliente: Cliente) => {
  console.log('✅ [NovoAgendamentoModal] Cliente selecionado:', cliente.nome)
  
  clienteSelecionado.value = cliente
  formData.value.clienteId = String(cliente.id)
  searchCliente.value = cliente.nome || ''
  dropdownAberto.value = false
  errors.value.clienteId = ''
}

// Lidar com blur do dropdown (fechar com delay para permitir clique)
const handleBlurDropdown = () => {
  setTimeout(() => {
    dropdownAberto.value = false
  }, 200)
}

// Selecionar cor
const selecionarCor = (cor: string) => {
  console.log('🎨 [NovoAgendamentoModal] Cor selecionada:', cor)
  formData.value.cor = cor
}

// Resetar formulário
const resetForm = () => {
  console.log('🔄 [NovoAgendamentoModal] Resetando formulário')
  
  formData.value = {
    clienteId: '',
    titulo: '',
    descricao: '',
    data: '',
    horaInicio: '',
    horaFim: '',
    cor: '#DBE9FE'
  }
  
  errors.value = {
    clienteId: '',
    titulo: '',
    data: '',
    horaInicio: '',
    horaFim: ''
  }
  
  searchCliente.value = ''
  clienteSelecionado.value = null
  dropdownAberto.value = false
  mostrarPaletaCores.value = false
}

// Validar campos
const validateForm = (): boolean => {
  let isValid = true
  
  // Limpar erros anteriores
  errors.value = {
    clienteId: '',
    titulo: '',
    data: '',
    horaInicio: '',
    horaFim: ''
  }
  
  // Validar cliente
  if (!formData.value.clienteId) {
    errors.value.clienteId = 'Selecione um cliente'
    isValid = false
  }
  
  // Validar título
  if (!formData.value.titulo.trim()) {
    errors.value.titulo = 'Digite um título'
    isValid = false
  }
  
  // Validar data
  if (!formData.value.data) {
    errors.value.data = 'Selecione uma data'
    isValid = false
  }
  
  // Validar hora início
  if (!formData.value.horaInicio) {
    errors.value.horaInicio = 'Selecione a hora de início'
    isValid = false
  }
  
  // Validar hora fim
  if (!formData.value.horaFim) {
    errors.value.horaFim = 'Selecione a hora de fim'
    isValid = false
  }
  
  // Validar se hora fim é maior que hora início
  if (formData.value.horaInicio && formData.value.horaFim) {
    if (formData.value.horaFim <= formData.value.horaInicio) {
      errors.value.horaFim = 'A hora de fim deve ser maior que a hora de início'
      isValid = false
    } else {
      // Validar se não há conflito com agendamentos existentes
      const inicioDisponivel = isHorarioDisponivel(formData.value.horaInicio, 'inicio')
      const fimDisponivel = isHorarioDisponivel(formData.value.horaFim, 'fim')
      
      if (!inicioDisponivel) {
        errors.value.horaInicio = 'Este horário está ocupado'
        isValid = false
      }
      
      if (!fimDisponivel) {
        errors.value.horaFim = 'Este horário cria conflito com agendamento existente'
        isValid = false
      }
    }
  }
  
  return isValid
}

// Handlers
const handleClose = () => {
  console.log('🔵 [NovoAgendamentoModal] Fechando modal')
  emit('close')
}

const handleSave = () => {
  console.log('💾 [NovoAgendamentoModal] Tentando salvar')
  
  if (!validateForm()) {
    console.warn('⚠️ [NovoAgendamentoModal] Formulário inválido')
    return
  }
  
  if (!props.profissionalId) {
    console.error('❌ [NovoAgendamentoModal] Sem profissionalId')
    return
  }
  
  console.log('✅ [NovoAgendamentoModal] Emitindo evento save')
  
  emit('save', {
    clienteId: formData.value.clienteId,
    titulo: formData.value.titulo,
    descricao: formData.value.descricao,
    data: formData.value.data,
    horaInicio: formData.value.horaInicio,
    horaFim: formData.value.horaFim,
    cor: formData.value.cor,
    profissionalId: props.profissionalId
  })
}

// Watch para limpar horários quando a data mudar
watch(() => formData.value.data, (novaData) => {
  console.log('👁️ [NovoAgendamentoModal] Data mudou:', novaData)
  if (!novaData) {
    formData.value.horaInicio = ''
    formData.value.horaFim = ''
  } else {
    // Limpar seleções anteriores ao mudar de data
    formData.value.horaInicio = ''
    formData.value.horaFim = ''
    
    // Log dos agendamentos do dia
    console.log('📅 [NovoAgendamentoModal] Agendamentos do dia:', agendamentosDoDia.value.length)
  }
})

// Watch para limpar hora fim quando hora início mudar
watch(() => formData.value.horaInicio, (novaHoraInicio, antigaHoraInicio) => {
  if (novaHoraInicio !== antigaHoraInicio && formData.value.horaFim) {
    console.log('👁️ [NovoAgendamentoModal] Hora início mudou, recalculando hora fim')
    
    // Verificar se a hora fim atual ainda é válida
    const horaFimDisponivel = isHorarioDisponivel(formData.value.horaFim, 'fim')
    
    if (!horaFimDisponivel) {
      console.log('⚠️ [NovoAgendamentoModal] Hora fim não é mais válida, limpando')
      formData.value.horaFim = ''
    }
  }
})
</script>
