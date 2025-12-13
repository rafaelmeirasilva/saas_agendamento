import type { Cliente } from '../../shared/types/Cliente'

// Estado compartilhado (singleton)
const clientes = ref<Cliente[]>([])
const loading = ref(false)
const error = ref<string | null>(null)

export const useClientes = () => {
  const supabase = useSupabaseClient()

  const fetchClientes = async () => {
    try {
      loading.value = true
      error.value = null

      const { data, error: fetchError } = await supabase
        .from('ag_clientes')
        .select('id, created_at, cpf, nome, email, telefone, endereco')
        .order('nome')

      if (fetchError) throw fetchError
      
      clientes.value = [...(data as Cliente[])]
    } catch (err: any) {
      error.value = err.message || 'Erro ao buscar clientes'
      console.error('❌ Erro ao buscar clientes:', err)
    } finally {
      loading.value = false
    }
  }

  const addCliente = async (dados: {
    cpf: string
    nome: string
    email?: string | null
    telefone?: string | null
    endereco?: string | null
  }) => {
    try {
      loading.value = true
      error.value = null

      const { error: rpcError } = await supabase.rpc('ag_add_cliente', {
        p_cpf: dados.cpf,
        p_nome: dados.nome,
        p_email: dados.email || null,
        p_telefone: dados.telefone || null,
        p_endereco: dados.endereco || null
      })

      if (rpcError) {
        throw rpcError
      }
    } catch (err: any) {
      error.value = err.message || 'Erro ao adicionar cliente'
      console.error('❌ Erro ao adicionar cliente:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  const getClienteById = async (id: number) => {
    try {
      const { data, error: fetchError } = await supabase
        .from('ag_clientes')
        .select('*')
        .eq('id', id)
        .single()

      if (fetchError) throw fetchError

      return data as Cliente
    } catch (err: any) {
      console.error('❌ Erro ao buscar cliente:', err)
      throw err
    }
  }

  const updateCliente = async (dados: {
    clienteId: number
    nome: string
    cpf: string
    email?: string | null
    telefone?: string | null
    endereco?: string | null
  }) => {
    try {
      loading.value = true
      error.value = null

      const { error: updateError } = await supabase
        .from('ag_clientes')
        .update({
          nome: dados.nome,
          cpf: dados.cpf,
          email: dados.email || null,
          telefone: dados.telefone || null,
          endereco: dados.endereco || null
        })
        .eq('id', dados.clienteId)

      if (updateError) {
        throw updateError
      }
    } catch (err: any) {
      error.value = err.message || 'Erro ao atualizar cliente'
      console.error('❌ Erro ao atualizar cliente:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  const deleteCliente = async (clienteId: number) => {
    try {
      loading.value = true
      error.value = null

      const { error: deleteError } = await supabase
        .from('ag_clientes')
        .delete()
        .eq('id', clienteId)

      if (deleteError) {
        throw deleteError
      }

      return { success: true, message: 'Cliente excluído com sucesso!' }
    } catch (err: any) {
      error.value = err.message || 'Erro ao deletar cliente'
      console.error('❌ Erro ao deletar cliente:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    clientes: readonly(clientes),
    loading: readonly(loading),
    error: readonly(error),
    fetchClientes,
    addCliente,
    updateCliente,
    deleteCliente,
    getClienteById
  }
}
