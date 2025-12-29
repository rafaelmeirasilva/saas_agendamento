<template>
  <div class="w-full max-w-md">
    <div class="text-center mb-8">
      <h2 class="text-3xl font-bold text-neutral-900 mb-2">Bem-vindo de volta</h2>
      <p class="text-neutral-600">Entre com suas credenciais para continuar</p>
    </div>

    <form class="space-y-6" @submit.prevent="handleLogin">
      <div v-if="errorMessage" class="p-3 bg-error-50 border border-error-200 rounded-lg">
        <p class="text-sm text-error-700">{{ errorMessage }}</p>
      </div>

      <BaseInput
        id="email"
        v-model="email"
        type="email"
        label="E-mail"
        placeholder="seu@email.com"
        required
        autocomplete="email"
      />

      <BaseInput
        id="password"
        v-model="password"
        type="password"
        label="Senha"
        placeholder="••••••••"
        required
        autocomplete="current-password"
      />

      <div class="flex items-center justify-between">
        <label class="flex items-center">
          <input
            v-model="rememberMe"
            type="checkbox"
            class="w-4 h-4 text-primary-600 border-neutral-300 rounded focus:ring-primary-500"
          />
          <span class="ml-2 text-sm text-neutral-700">Lembrar-me</span>
        </label>

        <NuxtLink to="/esqueci-senha" class="text-sm text-primary-600 hover:text-primary-700">
          Esqueceu a senha?
        </NuxtLink>
      </div>

      <BaseButton
        type="submit"
        variant="primary"
        size="lg"
        full-width
        :disabled="loading"
      >
        {{ loading ? 'Entrando...' : 'Entrar' }}
      </BaseButton>

      <p class="text-center text-sm text-neutral-600">
        Não tem uma conta?
        <a href="#" class="text-primary-600 hover:text-primary-700 font-medium">
          Cadastre-se
        </a>
      </p>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const email = ref('')
const password = ref('')
const rememberMe = ref(false)
const loading = ref(false)
const errorMessage = ref('')

const { login } = useAuth()

const handleLogin = async () => {
  if (!email.value || !password.value) {
    errorMessage.value = 'Por favor, preencha todos os campos'
    return
  }

  try {
    loading.value = true
    errorMessage.value = ''
    
    await login(email.value, password.value)
    
    await navigateTo('/')
  } catch (error: any) {
    errorMessage.value = error.message || 'Erro ao fazer login'
  } finally {
    loading.value = false
  }
}
</script>
