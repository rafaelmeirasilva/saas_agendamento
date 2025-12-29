export default defineNuxtRouteMiddleware(async (to, from) => {
  console.log('🔵 [Middleware authAdmin] Verificando permissão de admin...')
  
  const { checkIsAdmin } = useAuth()
  
  try {
    const isAdmin = await checkIsAdmin()
    
    console.log('👤 [Middleware authAdmin] É admin:', isAdmin)
    
    if (!isAdmin) {
      console.warn('⚠️ [Middleware authAdmin] Usuário não é admin, redirecionando para home')
      return navigateTo('/')
    }
    
    console.log('✅ [Middleware authAdmin] Acesso permitido')
  } catch (error) {
    console.error('❌ [Middleware authAdmin] Erro ao verificar permissão:', error)
    return navigateTo('/')
  }
})
