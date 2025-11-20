import type { Especialidade } from '../../shared/types/Especialidade'

export const useEspecialidades = () => {
  const supabase = useSupabaseClient()

  const especialidades = ref<Especialidade[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const fetchEspecialidades = async () => {
    try {
      loading.value = true
      error.value = null

      const { data, error: fetchError } = await supabase
        .from('ag_especialidades')
        .select('id, especialidade')
        .order('especialidade')

      if (fetchError) throw fetchError

      especialidades.value = data as Especialidade[]
    } catch (err: any) {
      error.value = err.message || 'Erro ao buscar especialidades'
      console.error('Erro ao buscar especialidades:', err)
    } finally {
      loading.value = false
    }
  }

  return {
    especialidades: readonly(especialidades),
    loading: readonly(loading),
    error: readonly(error),
    fetchEspecialidades
  }
}
