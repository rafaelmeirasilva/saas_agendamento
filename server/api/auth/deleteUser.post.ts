import { createClient } from '@supabase/supabase-js'

export default defineEventHandler(async (event) => {
  console.log('🔵 [API deleteUser] Iniciando deleção de usuário')

  try {
    // Lê o body da requisição
    const body = await readBody(event)
    const { userId } = body

    console.log('📦 [API deleteUser] user_id recebido:', userId)

    // Validação básica
    if (!userId) {
      console.error('❌ [API deleteUser] user_id é obrigatório')
      throw createError({
        statusCode: 400,
        message: 'user_id é obrigatório'
      })
    }

    // Pega as variáveis de ambiente
    const supabaseUrl = process.env.SUPABASE_URL
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

    if (!supabaseUrl || !supabaseServiceKey) {
      console.error('❌ [API deleteUser] Variáveis de ambiente não configuradas')
      throw createError({
        statusCode: 500,
        message: 'Configuração do servidor incompleta'
      })
    }

    // Cria cliente Supabase com service role
    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    })

    // 1. Deletar perfil da tabela ag_profiles
    console.log('🗑️ [API deleteUser] Deletando perfil da tabela ag_profiles...')
    const { error: profileError } = await supabaseAdmin
      .from('ag_profiles')
      .delete()
      .eq('user_id', userId)

    if (profileError) {
      console.error('❌ [API deleteUser] Erro ao deletar perfil:', profileError)
      throw createError({
        statusCode: 500,
        message: `Erro ao deletar perfil: ${profileError.message}`
      })
    }

    console.log('✅ [API deleteUser] Perfil deletado com sucesso')

    // 2. Deletar usuário do Supabase Auth
    console.log('🗑️ [API deleteUser] Deletando usuário do Supabase Auth...')
    const { error: authError } = await supabaseAdmin.auth.admin.deleteUser(userId)

    if (authError) {
      console.error('❌ [API deleteUser] Erro ao deletar usuário do Auth:', authError)
      throw createError({
        statusCode: 500,
        message: `Erro ao deletar usuário: ${authError.message}`
      })
    }

    console.log('✅ [API deleteUser] Usuário deletado do Auth com sucesso')

    return {
      success: true,
      message: 'Usuário deletado com sucesso'
    }

  } catch (error: any) {
    console.error('❌ [API deleteUser] Erro geral:', error)
    throw createError({
      statusCode: error.statusCode || 500,
      message: error.message || 'Erro ao deletar usuário'
    })
  }
})
