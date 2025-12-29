export const useAuth = () => {
  const supabase = useSupabaseClient()
  const user = useSupabaseUser()

  const login = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (error) {
      throw error
    }

    return data
  }

  const loginWithOtp = async (email: string) => {
    const { data, error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/confirm`
      }
    })

    if (error) {
      throw error
    }

    return data
  }

  const logout = async () => {
    const { error } = await supabase.auth.signOut()

    if (error) {
      throw error
    }

    await navigateTo('/login')
  }

  const updatePassword = async (newPassword: string) => {
    const { data, error } = await supabase.auth.updateUser({
      password: newPassword
    })

    if (error) {
      throw error
    }

    return data
  }

  const updateUserName = async (novoNome: string) => {
    const { data, error } = await supabase.rpc('ag_update_infos_user', {
      novo_nome: novoNome
    })

    if (error) {
      throw error
    }

    return data as { success: boolean; message: string }
  }

  const resetPassword = async (email: string) => {
    const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/redefinir-senha`,
    })

    if (error) {
      throw error
    }

    return data
  }

  const checkIsAdmin = async () => {
    const { data, error } = await supabase.rpc('ag_isadmin')

    if (error) {
      console.error('❌ [useAuth] Erro ao verificar admin:', error)
      return false
    }

    return data?.isadmin || false
  }

  const createUser = async (email: string, password: string, nome: string, role: string) => {
    console.log('🔵 [useAuth] Criando novo usuário via API')
    
    try {
      const response = await $fetch('/api/auth/createUser', {
        method: 'POST',
        body: {
          email,
          password,
          nome,
          role
        }
      })

      console.log('✅ [useAuth] Usuário criado com sucesso:', response)
      return response
    } catch (error: any) {
      console.error('❌ [useAuth] Erro ao criar usuário:', error)
      throw error
    }
  }

  const deleteUser = async (userId: string) => {
    console.log('🔵 [useAuth] Deletando usuário via API, userId:', userId)
    
    try {
      const response = await $fetch('/api/auth/deleteUser', {
        method: 'POST',
        body: {
          userId
        }
      })

      console.log('✅ [useAuth] Usuário deletado com sucesso:', response)
      return response
    } catch (error: any) {
      console.error('❌ [useAuth] Erro ao deletar usuário:', error)
      throw error
    }
  }

  return {
    user,
    login,
    loginWithOtp,
    logout,
    updatePassword,
    updateUserName,
    resetPassword,
    checkIsAdmin,
    createUser,
    deleteUser
  }
}
