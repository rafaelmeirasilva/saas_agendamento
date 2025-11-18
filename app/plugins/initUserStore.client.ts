export default defineNuxtPlugin(async (nuxtApp) => {
  const userStore = useUserStore()
  const user = useSupabaseUser()

  // Aguarda o próximo tick para garantir que tudo está inicializado
  await nextTick()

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
