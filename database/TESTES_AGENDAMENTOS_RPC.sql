-- ==============================================================
-- COMANDOS DE TESTE - ag_get_agendamentos_completos
-- ==============================================================

-- 1. Executar a função SQL no Supabase
-- Copie e cole no SQL Editor do Supabase Dashboard
-- Primeiro, execute o arquivo: database/functions/ag_get_agendamentos_completos.sql

-- 2. Testar a função sem filtros (retorna todos)
SELECT * FROM ag_get_agendamentos_completos();

-- 3. Testar com filtro de profissional
SELECT * FROM ag_get_agendamentos_completos(
  p_profissional_id := 7  -- Substitua pelo ID do profissional
);

-- 4. Testar com filtro de data
SELECT * FROM ag_get_agendamentos_completos(
  p_data_inicio := '2025-12-01',
  p_data_fim := '2025-12-31'
);

-- 5. Testar incluindo cancelados
SELECT * FROM ag_get_agendamentos_completos(
  p_incluir_cancelados := TRUE
);

-- 6. Testar com múltiplos filtros
SELECT * FROM ag_get_agendamentos_completos(
  p_profissional_id := 7,
  p_data_inicio := '2025-12-14',
  p_data_fim := '2025-12-20',
  p_incluir_cancelados := FALSE
);

-- ==============================================================
-- TESTE NO CONSOLE DO NAVEGADOR (JavaScript/TypeScript)
-- ==============================================================

-- Abra o console do navegador (F12) e execute:

/*
// Sem filtros
const { data, error } = await supabase.rpc('ag_get_agendamentos_completos')
if (error) console.error(error)
else console.log('Agendamentos:', data)

// Com filtro de profissional
const { data, error } = await supabase.rpc('ag_get_agendamentos_completos', {
  p_profissional_id: 7
})
if (error) console.error(error)
else console.log('Agendamentos do profissional 7:', data)

// Com filtros de data
const { data, error } = await supabase.rpc('ag_get_agendamentos_completos', {
  p_data_inicio: '2025-12-01',
  p_data_fim: '2025-12-31'
})
if (error) console.error(error)
else console.log('Agendamentos de dezembro:', data)

// Incluindo cancelados
const { data, error } = await supabase.rpc('ag_get_agendamentos_completos', {
  p_incluir_cancelados: true
})
if (error) console.error(error)
else console.log('Todos agendamentos (incluindo cancelados):', data)
*/

-- ==============================================================
-- VERIFICAR PERMISSÕES
-- ==============================================================

-- Verificar se a função foi criada
SELECT 
  p.proname as function_name,
  pg_get_functiondef(p.oid) as definition
FROM pg_proc p
WHERE p.proname = 'ag_get_agendamentos_completos';

-- Verificar permissões
SELECT 
  r.rolname,
  has_function_privilege(r.oid, 'ag_get_agendamentos_completos(bigint, bigint, date, date, boolean)', 'EXECUTE') as can_execute
FROM pg_roles r
WHERE r.rolname IN ('authenticated', 'anon', 'service_role');

-- ==============================================================
-- TROUBLESHOOTING
-- ==============================================================

-- Se houver erro de permissão, executar:
GRANT EXECUTE ON FUNCTION public.ag_get_agendamentos_completos TO authenticated;
GRANT EXECUTE ON FUNCTION public.ag_get_agendamentos_completos TO anon;

-- Para recriar a função (se necessário):
DROP FUNCTION IF EXISTS public.ag_get_agendamentos_completos;
-- Depois execute novamente o arquivo: database/functions/ag_get_agendamentos_completos.sql
