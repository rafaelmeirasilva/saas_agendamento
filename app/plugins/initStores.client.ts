export default defineNuxtPlugin(async (nuxtApp) => {
  // Inicializa todos os stores para que o Pinia DevTools possa reconhecê-los
  const userStore = useUserStore()
  const agendamentoStore = useAgendamentoStore()
  
  // Aguarda o próximo tick para garantir que tudo está inicializado
  await nextTick()
  
  const user = useSupabaseUser()

  if (user.value) {
    await userStore.fetchProfile()
  }

  // Observa mudanças no usuário
  watch(user, async (newUser) => {
    if (newUser) {
      await userStore.fetchProfile()
    } else {
      userStore.clearProfile()
    }
  })
})
