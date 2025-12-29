// Interface para a view ag_view_agendamentos_completos
export interface AgendamentoCompleto {
  // Dados do agendamento
  agendamento_id: number
  created_at: string
  user_id: string | null
  profissional_id: number | null
  cliente_id: number | null
  data: string | null
  hora_inicio: string | null
  hora_final: string | null
  titulo: string | null
  descricao: string | null
  cancelado: boolean | null
  cancelado_as: string | null
  cor: string | null
  
  // Dados do cliente
  cliente_nome: string | null
  cliente_cpf: string | null
  cliente_email: string | null
  cliente_telefone: string | null
  cliente_endereco: string | null
  
  // Dados do profissional
  profissional_nome: string | null
  especialidade_id: number | null
  especialidade: string | null
  profissional_profile_id: number | null
}
