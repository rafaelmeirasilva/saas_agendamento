export interface Agendamento {
  id: number
  created_at: string
  user_id: string | null
  profissional_id: number | null
  cliente_id: number | null
  data: string | null  // Date em formato YYYY-MM-DD
  hora_inicio: string | null  // Time em formato HH:MM:SS
  hora_final: string | null   // Time em formato HH:MM:SS
  titulo: string | null
  descricao: string | null
  cancelado: boolean | null
  cancelado_as: string | null
  cor: string | null  // Cor em hexadecimal (ex: #DBE9FE)
}
