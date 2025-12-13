import type { Profissional } from '../../shared/types/Profissional'

// Estado compartilhado (singleton)
const profissionais = ref<Profissional[]>([])
const loading = ref(false)
const error = ref<string | null>(null)

export const useProfissionais = () => {
  const supabase = useSupabaseClient()

  const fetchProfissionais = async () => {
    try {
      loading.value = true
      error.value = null

      const { data, error: rpcError } = await supabase.rpc('ag_get_profissionais')

      if (rpcError) {
        throw rpcError
      }
      
      profissionais.value = [...(data as Profissional[])]
    } catch (err: any) {
      error.value = err.message || 'Erro ao buscar profissionais'
    } finally {
      loading.value = false
    }
  }

  const getProfissionalById = (id: number) => {
    return profissionais.value.find(p => p.profissional_id === id)
  }

  const addProfissional = async (profile_id: number, especialidade_id: number) => {
    try {
      loading.value = true
      error.value = null

      const { error: insertError } = await supabase
        .from('ag_profissionais')
        .insert({
          profile_id,
          especialidade_id
        })

      if (insertError) {
        throw insertError
      }
    } catch (err: any) {
      error.value = err.message || 'Erro ao adicionar profissional'
      throw err
    } finally {
      loading.value = false
    }
  }

  const updateProfissional = async (profissional_id: number, profile_id: number, especialidade_id: number) => {
    try {
      loading.value = true
      error.value = null

      const { error: updateError } = await supabase
        .from('ag_profissionais')
        .update({
          profile_id,
          especialidade_id
        })
        .eq('id', profissional_id)

      if (updateError) {
        throw updateError
      }
    } catch (err: any) {
      error.value = err.message || 'Erro ao atualizar profissional'
      throw err
    } finally {
      loading.value = false
    }
  }

  const deleteProfissional = async (profissional_id: number) => {
    try {
      loading.value = true
      error.value = null

      const { error: deleteError } = await supabase
        .from('ag_profissionais')
        .delete()
        .eq('id', profissional_id)

      if (deleteError) {
        throw deleteError
      }

      return { success: true, message: 'Profissional excluído com sucesso!' }
    } catch (err: any) {
      error.value = err.message || 'Erro ao deletar profissional'
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    profissionais,
    loading,
    error,
    fetchProfissionais,
    getProfissionalById,
    addProfissional,
    updateProfissional,
    deleteProfissional
  }
}
