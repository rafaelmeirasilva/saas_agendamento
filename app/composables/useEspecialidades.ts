import type { Especialidade } from '../../shared/types/Especialidade'

// Estado compartilhado (singleton)
const especialidades = ref<Especialidade[]>([])
const loading = ref(false)
const error = ref<string | null>(null)

export const useEspecialidades = () => {
  const supabase = useSupabaseClient()

  const fetchEspecialidades = async () => {
    try {
      loading.value = true
      error.value = null

      console.log('🔄 Buscando especialidades do banco...')

      const { data, error: fetchError } = await supabase
        .from('ag_especialidades')
        .select('id, especialidade')
        .order('especialidade')

      if (fetchError) throw fetchError

      console.log('✅ Dados recebidos do banco:', data)
      
      // Força atualização reativa
      especialidades.value = [...(data as Especialidade[])]
      
      console.log('✅ Estado atualizado. Total:', especialidades.value.length)
    } catch (err: any) {
      error.value = err.message || 'Erro ao buscar especialidades'
      console.error('❌ Erro ao buscar especialidades:', err)
    } finally {
      loading.value = false
    }
  }

  const addEspecialidade = async (especialidade: string) => {
    try {
      loading.value = true
      error.value = null

      console.log('📝 Adicionando especialidade:', especialidade)

      const { error: rpcError } = await supabase.rpc('ag_add_especialidade', {
        p_especialidade: especialidade
      })

      if (rpcError) {
        console.error('❌ Erro na RPC:', rpcError)
        throw rpcError
      }

      console.log('✅ Especialidade adicionada com sucesso')
    } catch (err: any) {
      error.value = err.message || 'Erro ao adicionar especialidade'
      console.error('❌ Erro ao adicionar especialidade:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  const updateEspecialidade = async (id: number, especialidade: string) => {
    try {
      loading.value = true
      error.value = null

      console.log('📝 Atualizando especialidade ID:', id, 'para:', especialidade)

      const { error: rpcError } = await supabase.rpc('ag_update_especialidade', {
        p_id: id,
        p_especialidade: especialidade
      })

      if (rpcError) {
        console.error('❌ Erro na RPC:', rpcError)
        throw rpcError
      }

      console.log('✅ Especialidade atualizada com sucesso')
    } catch (err: any) {
      error.value = err.message || 'Erro ao atualizar especialidade'
      console.error('❌ Erro ao atualizar especialidade:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  const getEspecialidadeById = async (id: number) => {
    try {
      const { data, error: fetchError } = await supabase
        .from('ag_especialidades')
        .select('id, especialidade')
        .eq('id', id)
        .single()

      if (fetchError) throw fetchError

      return data as Especialidade
    } catch (err: any) {
      console.error('Erro ao buscar especialidade:', err)
      throw err
    }
  }

  const deleteEspecialidade = async (id: number) => {
    try {
      loading.value = true
      error.value = null

      const { error: deleteError } = await supabase
        .from('ag_especialidades')
        .delete()
        .eq('id', id)

      if (deleteError) throw deleteError

      return { success: true, message: 'Especialidade excluída com sucesso!' }
    } catch (err: any) {
      error.value = err.message || 'Erro ao excluir especialidade'
      console.error('Erro ao excluir especialidade:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    especialidades,
    loading,
    error,
    fetchEspecialidades,
    addEspecialidade,
    updateEspecialidade,
    getEspecialidadeById,
    deleteEspecialidade
  }
}
