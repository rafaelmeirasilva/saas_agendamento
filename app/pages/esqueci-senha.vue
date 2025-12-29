<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100 p-4">
    <div class="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
      <!-- Cabeçalho -->
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-neutral-900 mb-2">
          Sistema de Agendamento
        </h1>
        <h2 class="text-xl font-semibold text-primary-600 mb-4">
          Recuperar Senha
        </h2>
        <p class="text-sm text-neutral-600">
          Digite seu email para receber as instruções de recuperação
        </p>
      </div>

      <!-- Formulário -->
      <form @submit.prevent class="space-y-6">
        <div>
          <label class="block text-sm font-medium text-neutral-700 mb-2">
            Email *
          </label>
          <BaseInput
            id="email-recuperacao-input"
            v-model="email"
            type="email"
            placeholder="seu@email.com"
            required
          />
        </div>

        <BaseButton
          variant="primary"
          size="md"
          type="submit"
          :loading="enviando"
          :disabled="enviando"
          @click="handleEnviar"
          class="w-full"
        >
          Enviar Email de Recuperação
        </BaseButton>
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

    <BaseModal
      :isOpen="modalAberto"
      title="Email de Recuperação Enviado"
      size="sm"
      :showCancelButton="false"
      confirmText="Entendi"
      confirmVariant="primary"
      @close="handleModalConfirm"
      @confirm="handleModalConfirm"
    >
      <p class="text-neutral-600">
        Se o email informado existir em nosso sistema, você receberá um link de recuperação de senha em breve.
      </p>
      <p class="text-neutral-600 mt-4">
        Verifique também sua caixa de spam caso não encontre o email.
      </p>
    </BaseModal>
  </div>
</template>

<script setup lang="ts">
const { resetPassword } = useAuth()
const { showError } = useNotification()

const email = ref('')
const enviando = ref(false)
const modalAberto = ref(false)

const handleEnviar = async () => {
  console.log('🔵 [EsqueciSenha] handleEnviar chamado')
  
  // Validação
  if (!email.value || email.value.trim() === '') {
    console.warn('⚠️ [EsqueciSenha] Email vazio')
    showError('Digite seu email')
    return
  }

  try {
    enviando.value = true
    console.log('🔄 [EsqueciSenha] Enviando email de recuperação...')
    
    await resetPassword(email.value)
    
    console.log('✅ [EsqueciSenha] Email enviado com sucesso')
    
    // Abre o modal informativo
    modalAberto.value = true
    
  } catch (error: any) {
    console.error('❌ [EsqueciSenha] Erro ao enviar email:', error)
    showError(error.message || 'Erro ao enviar email de recuperação')
  } finally {
    enviando.value = false
    console.log('🏁 [EsqueciSenha] Processo finalizado')
  }
}

const handleModalConfirm = async () => {
  console.log('🔵 [EsqueciSenha] Redirecionando para login...')
  modalAberto.value = false
  await navigateTo('/login')
}

definePageMeta({
  layout: false
})
</script>