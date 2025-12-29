<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100 p-4">
    <div class="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
      <!-- Cabeçalho -->
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-neutral-900 mb-2">
          Sistema de Agendamento
        </h1>
        <h2 class="text-xl font-semibold text-primary-600 mb-4">
          Nova Senha
        </h2>
        <p class="text-sm text-neutral-600">
          Defina uma nova senha para sua conta
        </p>
      </div>

      <!-- Formulário -->
      <form @submit.prevent="handleRedefinirSenha" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-neutral-700 mb-2">
            Nova Senha *
          </label>
          <BaseInput
            :id="'nova-senha-' + instanceId"
            v-model="novaSenha"
            type="password"
            placeholder="Digite sua nova senha"
            required
          />
          <div class="mt-2 space-y-1">
            <p class="text-xs text-neutral-600 font-medium">Força da senha: Válida</p>
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-neutral-700 mb-2">
            Confirmar Nova Senha *
          </label>
          <BaseInput
            :id="'confirmar-senha-' + instanceId"
            v-model="confirmarSenha"
            type="password"
            placeholder="Confirme sua nova senha"
            required
          />
        </div>

        <div class="bg-neutral-50 rounded-lg p-3 mt-4">
          <p class="text-xs font-medium text-neutral-700 mb-2">Requisitos da senha:</p>
          <ul class="text-xs text-neutral-600 space-y-1">
            <li>• Pelo menos 6 caracteres</li>
          </ul>
        </div>

        <div class="flex gap-3 pt-4">
          <BaseButton
            variant="secondary"
            size="md"
            :disabled="salvando"
            @click="handleLimpar"
            class="flex-1"
          >
            Limpar
          </BaseButton>
          
          <BaseButton
            variant="primary"
            size="md"
            type="submit"
            :loading="salvando"
            :disabled="salvando"
            class="flex-1"
          >
            Alterar Senha
          </BaseButton>
        </div>
      </form>

      <!-- Link Voltar -->
      <div class="mt-6 text-center">
        <NuxtLink
          to="/login"
          class="inline-flex items-center gap-2 text-sm text-primary-600 hover:text-primary-700 font-medium transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-4 h-4">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Voltar para o Login
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { updatePassword } = useAuth()
const { showSuccess, showError } = useNotification()

const novaSenha = ref('')
const confirmarSenha = ref('')
const salvando = ref(false)

// ID único para evitar problemas de hidratação
const instanceId = ref('')

onMounted(() => {
  instanceId.value = Math.random().toString(36).substring(2, 9)
  console.log('🔵 [RedefinirSenha] Página montada')
})

const handleLimpar = () => {
  novaSenha.value = ''
  confirmarSenha.value = ''
}

const handleRedefinirSenha = async () => {
  console.log('🔵 [RedefinirSenha] handleRedefinirSenha chamado')
  
  // Validações
  if (!novaSenha.value || !confirmarSenha.value) {
    console.warn('⚠️ [RedefinirSenha] Campos vazios')
    showError('Preencha todos os campos')
    return
  }

  if (novaSenha.value.length < 6) {
    console.warn('⚠️ [RedefinirSenha] Senha muito curta')
    showError('A senha deve ter pelo menos 6 caracteres')
    return
  }

  if (novaSenha.value !== confirmarSenha.value) {
    console.warn('⚠️ [RedefinirSenha] Senhas não conferem')
    showError('As senhas não conferem')
    return
  }

  try {
    salvando.value = true
    console.log('🔄 [RedefinirSenha] Redefinindo senha...')
    
    await updatePassword(novaSenha.value)
    
    console.log('✅ [RedefinirSenha] Senha redefinida com sucesso')
    showSuccess('Senha alterada com sucesso!')
    
    // Aguarda um pouco e redireciona para login
    await new Promise(resolve => setTimeout(resolve, 1500))
    await navigateTo('/login')
    
  } catch (error: any) {
    console.error('❌ [RedefinirSenha] Erro ao redefinir senha:', error)
    showError(error.message || 'Erro ao alterar senha')
  } finally {
    salvando.value = false
    console.log('🏁 [RedefinirSenha] Processo finalizado')
  }
}

definePageMeta({
  layout: false
})
</script>