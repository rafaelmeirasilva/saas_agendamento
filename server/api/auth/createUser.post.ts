import { createClient } from '@supabase/supabase-js'

export default defineEventHandler(async (event) => {
  console.log('🔵 [API createUser] Iniciando criação de usuário')

  try {
    // Lê o body da requisição
    const body = await readBody(event)
    const { email, password, nome, role } = body

    console.log('📦 [API createUser] Dados recebidos:', { email, nome, role })

    // Validações básicas
    if (!email || !password || !nome || !role) {
      console.error('❌ [API createUser] Dados obrigatórios faltando')
      throw createError({
        statusCode: 400,
        message: 'Email, senha, nome e role são obrigatórios'
      })
    }

    // Pega as variáveis de ambiente
    const supabaseUrl = process.env.SUPABASE_URL
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

    if (!supabaseUrl || !supabaseServiceKey) {
      console.error('❌ [API createUser] Variáveis de ambiente não configuradas')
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

    // 1. Criar usuário no auth.users (apenas email e senha)
    console.log('🔵 [API createUser] Criando usuário no Supabase Auth...')
    const { data: userData, error: authError } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true // Auto-confirma o email
    })

    if (authError) {
      console.error('❌ [API createUser] Erro ao criar usuário no Auth:', authError)
      throw createError({
        statusCode: 500,
        message: `Erro ao criar usuário: ${authError.message}`
      })
    }

    console.log('✅ [API createUser] Usuário criado no Auth com ID:', userData.user.id)

    // 2. Inserir perfil na tabela ag_profiles
    console.log('🔵 [API createUser] Inserindo perfil na tabela ag_profiles...')
    const { data: profileData, error: profileError } = await supabaseAdmin
      .from('ag_profiles')
      .insert({
        user_id: userData.user.id,
        nome,
        email,
        role
      })
      .select()
      .single()

    if (profileError) {
      console.error('❌ [API createUser] Erro ao criar perfil:', profileError)
      
      // Se falhar ao criar o perfil, tenta deletar o usuário criado
      console.log('🗑️ [API createUser] Revertendo: deletando usuário criado...')
      await supabaseAdmin.auth.admin.deleteUser(userData.user.id)
      
      throw createError({
        statusCode: 500,
        message: `Erro ao criar perfil: ${profileError.message}`
      })
    }

    console.log('✅ [API createUser] Perfil criado com sucesso:', profileData.id)

    return {
      success: true,
      message: 'Usuário criado com sucesso',
      data: {
        userId: userData.user.id,
        profileId: profileData.id,
        email: userData.user.email,
        nome: profileData.nome,
        role: profileData.role
      }
    }

  } catch (error: any) {
    console.error('❌ [API createUser] Erro geral:', error)
    throw createError({
      statusCode: error.statusCode || 500,
      message: error.message || 'Erro ao criar usuário'
    })
  }
})
