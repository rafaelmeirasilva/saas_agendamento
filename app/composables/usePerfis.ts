import type { Perfil } from '../../shared/types/Perfil'

// Estado compartilhado (singleton)
const perfis = ref<Perfil[]>([])
const loading = ref(false)
const error = ref<string | null>(null)

export const usePerfis = () => {
  const supabase = useSupabaseClient()

  const fetchPerfis = async () => {
    try {
      loading.value = true
      error.value = null

      console.log('🔄 Buscando perfis do banco...')

      const { data, error: rpcError } = await supabase.rpc('ag_get_all_profiles_if_admin')

      if (rpcError) {
        console.error('❌ Erro na RPC:', rpcError)
        throw rpcError
      }

      console.log('✅ Dados recebidos do banco:', data)
      
      // Força atualização reativa
      perfis.value = [...(data as Perfil[])]
      
      console.log('✅ Estado atualizado. Total:', perfis.value.length)
    } catch (err: any) {
      error.value = err.message || 'Erro ao buscar perfis'
      console.error('❌ Erro ao buscar perfis:', err)
    } finally {
      loading.value = false
    }
  }

  return {
    perfis,
    loading,
    error,
    fetchPerfis
  }
}
