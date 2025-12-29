<template>
  <BaseModal
    :isOpen="isOpen"
    title="Novo Usuário"
    size="md"
    confirmText="Criar Usuário"
    cancelText="Cancelar"
    @close="handleClose"
    @confirm="handleConfirm"
    @cancel="handleClose"
  >
    <form @submit.prevent class="space-y-4">
      <div>
        <label class="block text-sm font-medium text-neutral-700 mb-2">
          Nome Completo *
        </label>
        <BaseInput
          :id="'nome-' + instanceId"
          v-model="nome"
          type="text"
          placeholder="Digite o nome completo"
          required
        />
        <p v-if="errors.nome" class="text-xs text-error-600 mt-1">{{ errors.nome }}</p>
      </div>

      <div>
        <label class="block text-sm font-medium text-neutral-700 mb-2">
          E-mail *
        </label>
        <BaseInput
          :id="'email-' + instanceId"
          v-model="email"
          type="email"
          placeholder="Digite o e-mail"
          required
        />
        <p v-if="errors.email" class="text-xs text-error-600 mt-1">{{ errors.email }}</p>
      </div>

      <div>
        <label class="block text-sm font-medium text-neutral-700 mb-2">
          Senha *
        </label>
        <BaseInput
          :id="'senha-' + instanceId"
          v-model="senha"
          type="password"
          placeholder="Digite a senha"
          required
        />
        <p v-if="errors.senha" class="text-xs text-error-600 mt-1">{{ errors.senha }}</p>
      </div>

      <div>
        <label class="block text-sm font-medium text-neutral-700 mb-2">
          Confirmar Senha *
        </label>
        <BaseInput
          :id="'confirmar-senha-' + instanceId"
          v-model="confirmarSenha"
          type="password"
          placeholder="Confirme a senha"
          required
        />
        <p v-if="errors.confirmarSenha" class="text-xs text-error-600 mt-1">{{ errors.confirmarSenha }}</p>
      </div>

      <div>
        <label class="block text-sm font-medium text-neutral-700 mb-2">
          Tipo de Usuário *
        </label>
        <BaseSelect
          :id="'tipo-' + instanceId"
          v-model="tipoUsuario"
          :options="tiposUsuario"
          required
        />
      </div>
    </form>
  </BaseModal>
</template>

<script setup lang="ts">
interface Props {
  isOpen: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  close: []
  userCreated: []
}>()

const { createUser } = useAuth()
const { showSuccess, showError } = useNotification()

const nome = ref('')
const email = ref('')
const senha = ref('')
const confirmarSenha = ref('')
const tipoUsuario = ref('user')
const errors = ref<Record<string, string>>({})
const loading = ref(false)

// Opções de tipo de usuário
const tiposUsuario = [
  { value: 'user', label: 'Usuário' },
  { value: 'admin', label: 'Administrador' }
]

// ID único para evitar problemas de hidratação
const instanceId = ref('')

onMounted(() => {
  instanceId.value = Math.random().toString(36).substring(2, 9)
})

const validarCampos = (): boolean => {
  console.log('🔵 [NovoUsuarioModal] Validando campos...')
  errors.value = {}

  if (!nome.value.trim()) {
    errors.value.nome = 'Nome é obrigatório'
  }

  if (!email.value.trim()) {
    errors.value.email = 'E-mail é obrigatório'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    errors.value.email = 'E-mail inválido'
  }

  if (!senha.value) {
    errors.value.senha = 'Senha é obrigatória'
  } else if (senha.value.length < 6) {
    errors.value.senha = 'Senha deve ter no mínimo 6 caracteres'
  }

  if (!confirmarSenha.value) {
    errors.value.confirmarSenha = 'Confirmação de senha é obrigatória'
  } else if (senha.value !== confirmarSenha.value) {
    errors.value.confirmarSenha = 'As senhas não conferem'
  }

  if (!tipoUsuario.value) {
    errors.value.tipoUsuario = 'Tipo de usuário é obrigatório'
  }

  const isValid = Object.keys(errors.value).length === 0
  console.log(isValid ? '✅ [NovoUsuarioModal] Validação OK' : '❌ [NovoUsuarioModal] Erros de validação:', errors.value)
  
  return isValid
}

const handleClose = () => {
  console.log('🔵 [NovoUsuarioModal] Fechando modal')
  limparCampos()
  emit('close')
}

const handleConfirm = async () => {
  console.log('🔵 [NovoUsuarioModal] Confirmar criação de usuário')
  
  if (!validarCampos()) {
    console.warn('⚠️ [NovoUsuarioModal] Validação falhou')
    return
  }

  loading.value = true

  try {
    console.log('🔄 [NovoUsuarioModal] Criando usuário...')
    
    await createUser(email.value, senha.value, nome.value, tipoUsuario.value)
    
    console.log('✅ [NovoUsuarioModal] Usuário criado com sucesso!')
    showSuccess('Usuário criado com sucesso!')
    
    limparCampos()
    emit('userCreated')
    emit('close')
    
  } catch (error: any) {
    console.error('❌ [NovoUsuarioModal] Erro ao criar usuário:', error)
    
    const mensagemErro = error?.data?.message || error?.message || 'Erro ao criar usuário'
    showError(mensagemErro)
    
  } finally {
    loading.value = false
  }
}

const limparCampos = () => {
  nome.value = ''
  email.value = ''
  senha.value = ''
  confirmarSenha.value = ''
  tipoUsuario.value = 'user'
  errors.value = {}
}
</script>
