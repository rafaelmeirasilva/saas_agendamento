<template>
  <div class="bg-white rounded-lg shadow-sm border border-neutral-200 p-6">
    <h2 class="text-xl font-semibold text-neutral-900 mb-6">Alterar Senha</h2>
    
    <form @submit.prevent class="space-y-4">
      <div>
        <label class="block text-sm font-medium text-neutral-700 mb-2">
          Nova Senha *
        </label>
        <BaseInput
          id="nova-senha-input"
          v-model="novaSenha"
          type="password"
          placeholder="Digite sua nova senha"
          required
        />
        <p class="text-xs text-neutral-500 mt-2">
          Pelo menos 6 caracteres
        </p>
      </div>

      <div>
        <label class="block text-sm font-medium text-neutral-700 mb-2">
          Confirmar Nova Senha *
        </label>
        <BaseInput
          id="confirmar-senha-input"
          v-model="confirmarSenha"
          type="password"
          placeholder="Confirme sua nova senha"
          required
        />
      </div>

      <div class="flex justify-end gap-3 pt-4">
        <BaseButton
          variant="secondary"
          size="md"
          :disabled="salvando"
          @click="handleLimpar"
        >
          Limpar
        </BaseButton>
        
        <BaseButton
          variant="primary"
          size="md"
          type="submit"
          :loading="salvando"
          :disabled="salvando"
          @click="handleAlterarSenha"
        >
          Alterar Senha
        </BaseButton>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
const { updatePassword } = useAuth()
const { showSuccess, showError } = useNotification()

const novaSenha = ref('')
const confirmarSenha = ref('')
const salvando = ref(false)

const handleLimpar = () => {
  novaSenha.value = ''
  confirmarSenha.value = ''
}

const handleAlterarSenha = async () => {
  console.log('🔵 [ChangePassword] handleAlterarSenha chamado')
  
  // Validações
  if (!novaSenha.value || !confirmarSenha.value) {
    console.warn('⚠️ [ChangePassword] Campos vazios')
    showError('Preencha todos os campos')
    return
  }

  if (novaSenha.value.length < 6) {
    console.warn('⚠️ [ChangePassword] Senha muito curta')
    showError('A senha deve ter pelo menos 6 caracteres')
    return
  }

  if (novaSenha.value !== confirmarSenha.value) {
    console.warn('⚠️ [ChangePassword] Senhas não conferem')
    showError('As senhas não conferem')
    return
  }

  try {
    salvando.value = true
    console.log('🔄 [ChangePassword] Iniciando alteração de senha...')
    
    await updatePassword(novaSenha.value)
    
    console.log('✅ [ChangePassword] Senha alterada com sucesso')
    showSuccess('Senha alterada com sucesso!')
    
    // Limpa os campos
    handleLimpar()
    
  } catch (error: any) {
    console.error('❌ [ChangePassword] Erro ao alterar senha:', error)
    showError(error.message || 'Erro ao alterar senha')
  } finally {
    salvando.value = false
    console.log('🏁 [ChangePassword] Processo finalizado')
  }
}
</script>
