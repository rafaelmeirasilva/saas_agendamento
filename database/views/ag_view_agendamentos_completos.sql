-- View: ag_view_agendamentos_completos
-- Descrição: View que combina dados de agendamentos com informações de clientes e profissionais
-- Criado em: 2025-12-16

CREATE OR REPLACE VIEW public.ag_view_agendamentos_completos AS
SELECT
  -- Dados do agendamento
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
  
  -- Dados do cliente
  c.nome AS cliente_nome,
  c.cpf AS cliente_cpf,
  c.email AS cliente_email,
  c.telefone AS cliente_telefone,
  c.endereco AS cliente_endereco,
  
  -- Dados do profissional (da view existente)
  vp.profissional_nome,
  vp.especialidade_id,
  vp.especialidade,
  vp.profile_id AS profissional_profile_id

FROM
  ag_agendamentos a
  LEFT JOIN ag_clientes c ON c.id = a.cliente_id
  LEFT JOIN ag_view_profissionais vp ON vp.profissional_id = a.profissional_id;

-- Comentário da view
COMMENT ON VIEW public.ag_view_agendamentos_completos IS 
  'View completa de agendamentos com informações de clientes (nome, CPF, email, telefone, endereço) e profissionais (nome, especialidade)';
