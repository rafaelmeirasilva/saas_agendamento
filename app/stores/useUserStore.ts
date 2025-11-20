import { defineStore } from 'pinia'
import type { Profile } from '../../shared/types/Profile'

export const useUserStore = defineStore('user', () => {
  const supabase = useSupabaseClient()
  const user = useSupabaseUser()

  const profile = ref<Profile | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  const fetchProfile = async () => {
    if (!user.value) {
      profile.value = null
      return
    }

    try {
      loading.value = true
      error.value = null

      const { data, error: fetchError } = await supabase
        .from('ag_profiles')
        .select('*')
        .single()

      if (fetchError) throw fetchError

      profile.value = data as Profile
    } catch (err: any) {
      error.value = err.message || 'Erro ao buscar perfil'
      console.error('Erro ao buscar perfil:', err)
    } finally {
      loading.value = false
    }
  }

  const clearProfile = () => {
    profile.value = null
    error.value = null
  }

  const isAdmin = computed(() => profile.value?.role === 'admin')

  return {
    profile: readonly(profile),
    loading: readonly(loading),
    error: readonly(error),
    isAdmin: readonly(isAdmin),
    fetchProfile,
    clearProfile
  }
})
