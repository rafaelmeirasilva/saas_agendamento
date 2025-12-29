<template>
  <div class="p-8 max-w-4xl mx-auto">
    <h1 class="text-3xl font-bold text-neutral-900 mb-8">Perfil</h1>
    
    <div class="space-y-6">
      <!-- Informações Pessoais -->
      <div class="bg-white rounded-lg shadow-sm border border-neutral-200 p-6">
        <h2 class="text-xl font-semibold text-neutral-900 mb-6">Informações Pessoais</h2>
        
        <form @submit.prevent class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-neutral-700 mb-2">
              Nome
            </label>
            <BaseInput
              id="nome-input"
              v-model="nome"
              type="text"
              placeholder="Digite seu nome"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-neutral-700 mb-2">
              Email
            </label>
            <BaseInput
              id="email-input"
              v-model="email"
              type="email"
              placeholder="seu@email.com"
              disabled
            />
          </div>

          <div class="flex justify-end gap-3 pt-4">
            <BaseButton
              variant="secondary"
              size="md"
              :disabled="salvando"
              @click="handleCancelar"
            >
              Cancelar
            </BaseButton>
            
            <BaseButton
              variant="primary"
              size="md"
              type="submit"
              :loading="salvando"
              :disabled="salvando"
              @click="handleSalvar"
            >
              Salvar
            </BaseButton>
          </div>
        </form>
      </div>

      <!-- Alterar Senha -->
      <ChangePassword />
    </div>
  </div>
</template>

<script setup lang="ts">
const userStore = useUserStore()
const { profile } = storeToRefs(userStore)
const { updateUserName } = useAuth()
const { showSuccess, showError } = useNotification()

const nome = ref('')
const email = ref('')
const salvando = ref(false)

watch(() => profile.value, (newProfile) => {
  if (newProfile) {
    nome.value = newProfile.nome || ''
  }
}, { immediate: true })

onMounted(() => {
  const user = useSupabaseUser()
  if (user.value) {
    email.value = user.value.email || ''
  }
  
  if (profile.value) {
    nome.value = profile.value.nome || ''
  }
})

const handleCancelar = () => {
  console.log('🔄 [Perfil] Cancelando edição')
  nome.value = profile.value?.nome || ''
}

const handleSalvar = async () => {
  console.log('🔵 [Perfil] handleSalvar chamado')
  
  // Validação
  if (!nome.value || nome.value.trim() === '') {
    console.warn('⚠️ [Perfil] Nome vazio')
    showError('O nome não pode estar vazio')
    return
  }

  // Verifica se houve mudança
  if (nome.value === profile.value?.nome) {
    console.log('ℹ️ [Perfil] Nome não foi alterado')
    showError('Nenhuma alteração foi feita')
    return
  }

  try {
    salvando.value = true
    console.log('🔄 [Perfil] Atualizando nome para:', nome.value)
    
    const resultado = await updateUserName(nome.value)
    
    if (resultado.success) {
      console.log('✅ [Perfil] Nome atualizado com sucesso')
      
      // Atualiza o store
      await userStore.fetchProfile()
      
      showSuccess(resultado.message || 'Nome atualizado com sucesso!')
    } else {
      console.error('❌ [Perfil] Falha ao atualizar:', resultado.message)
      showError(resultado.message || 'Erro ao atualizar nome')
    }
    
  } catch (error: any) {
    console.error('❌ [Perfil] Erro ao atualizar nome:', error)
    showError(error.message || 'Erro ao atualizar nome')
  } finally {
    salvando.value = false
    console.log('🏁 [Perfil] Processo finalizado')
  }
}

definePageMeta({
  layout: 'default'
})
</script>
