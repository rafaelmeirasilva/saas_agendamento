-- Função: ag_get_agendamentos_completos
-- Descrição: Retorna agendamentos completos com dados de clientes e profissionais
-- Bypassa RLS usando SECURITY DEFINER para permitir acesso administrativo
-- Criado em: 2025-12-16

CREATE OR REPLACE FUNCTION public.ag_get_agendamentos_completos(
  p_profissional_id BIGINT DEFAULT NULL,
  p_cliente_id BIGINT DEFAULT NULL,
  p_data_inicio DATE DEFAULT NULL,
  p_data_fim DATE DEFAULT NULL,
  p_incluir_cancelados BOOLEAN DEFAULT FALSE
)
RETURNS TABLE (
  agendamento_id BIGINT,
  created_at TIMESTAMPTZ,
  user_id UUID,
  profissional_id BIGINT,
  cliente_id BIGINT,
  data DATE,
  hora_inicio TIME WITH TIME ZONE,
  hora_final TIME WITH TIME ZONE,
  titulo TEXT,
  descricao TEXT,
  cancelado BOOLEAN,
  cancelado_as TIMESTAMP,
  cor TEXT,
  cliente_nome TEXT,
  cliente_cpf TEXT,
  cliente_email TEXT,
  cliente_telefone TEXT,
  cliente_endereco TEXT,
  profissional_nome TEXT,
  especialidade_id BIGINT,
  especialidade TEXT,
  profissional_profile_id BIGINT
)
SECURITY DEFINER -- Executa com privilégios do owner, bypassa RLS
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT
    a.id AS agendamento_id,
    a.created_at,
    a.user_id,
    a.profissional_id,
    a.cliente_id,
    a.data,
    a.hora_inicio,
    a.hora_final,
    a.titulo,
    a.descricao,
    a.cancelado,
    a.cancelado_as,
    a.cor,
    c.nome AS cliente_nome,
    c.cpf AS cliente_cpf,
    c.email AS cliente_email,
    c.telefone AS cliente_telefone,
    c.endereco AS cliente_endereco,
    vp.profissional_nome,
    vp.especialidade_id,
    vp.especialidade,
    vp.profile_id AS profissional_profile_id
  FROM
    ag_agendamentos a
    LEFT JOIN ag_clientes c ON c.id = a.cliente_id
    LEFT JOIN ag_view_profissionais vp ON vp.profissional_id = a.profissional_id
  WHERE
    -- Filtro de profissional (opcional)
    (p_profissional_id IS NULL OR a.profissional_id = p_profissional_id)
    -- Filtro de cliente (opcional)
    AND (p_cliente_id IS NULL OR a.cliente_id = p_cliente_id)
    -- Filtro de data inicial (opcional)
    AND (p_data_inicio IS NULL OR a.data >= p_data_inicio)
    -- Filtro de data final (opcional)
    AND (p_data_fim IS NULL OR a.data <= p_data_fim)
    -- Filtro de cancelados
    AND (p_incluir_cancelados = TRUE OR a.cancelado = FALSE)
  ORDER BY
    a.data ASC,
    a.hora_inicio ASC;
END;
$$;

-- Comentário da função
COMMENT ON FUNCTION public.ag_get_agendamentos_completos IS 
  'Retorna lista completa de agendamentos com dados de clientes e profissionais. Usa SECURITY DEFINER para bypassar RLS.';

-- Conceder permissão de execução para usuários autenticados
GRANT EXECUTE ON FUNCTION public.ag_get_agendamentos_completos TO authenticated;
