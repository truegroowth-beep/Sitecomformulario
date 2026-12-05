-- ============================================================================
-- Migration: 20261205203500_add_empresa_and_prioridade_to_diagnosticos.sql
-- Projeto: True Growth — Formulário Universal
-- Objetivo:
--   1. Adicionar as colunas `empresa` e `prioridade` na tabela `public.diagnosticos`
--      sem excluir ou sobrescrever registros existentes.
--   2. Garantir que campos legados (`faturamento`, `funcionarios`, `comercial`, `dor`)
--      permaneçam opcionais (NULL permitido) para compatibilidade com o novo formulário.
--   3. Preservar RLS ativo na tabela `public.diagnosticos`, garantindo permissão
--      somente de INSERT para visitantes não autenticados (`anon`) sem liberar
--      SELECT/UPDATE/DELETE públicos.
-- ============================================================================

BEGIN;

-- 1. Novas colunas necessárias para o formulário universal
ALTER TABLE public.diagnosticos
  ADD COLUMN IF NOT EXISTS empresa text,
  ADD COLUMN IF NOT EXISTS prioridade text;

COMMENT ON COLUMN public.diagnosticos.empresa IS 'Nome da empresa informado no formulário universal.';
COMMENT ON COLUMN public.diagnosticos.prioridade IS 'Opção selecionada em "Qual é sua prioridade agora?".';

-- 2. Garantir que colunas legadas não bloqueiem inserções do novo formulário
DO $$
DECLARE
  col_name text;
BEGIN
  FOREACH col_name IN ARRAY ARRAY['faturamento', 'funcionarios', 'comercial', 'dor']
  LOOP
    IF EXISTS (
      SELECT 1
      FROM information_schema.columns
      WHERE table_schema = 'public'
        AND table_name = 'diagnosticos'
        AND column_name = col_name
        AND is_nullable = 'NO'
    ) THEN
      EXECUTE format('ALTER TABLE public.diagnosticos ALTER COLUMN %I DROP NOT NULL', col_name);
    END IF;
  END LOOP;
END $$;

-- 3. Índice auxiliar para segmentação comercial por prioridade
CREATE INDEX IF NOT EXISTS idx_diagnosticos_prioridade
  ON public.diagnosticos (prioridade);

-- 4. Segurança (RLS): manter Row Level Security habilitado e garantir INSERT-only para anon
ALTER TABLE public.diagnosticos ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'diagnosticos'
      AND cmd = 'INSERT'
      AND (roles @> ARRAY['anon']::name[] OR roles @> ARRAY['public']::name[])
  ) THEN
    CREATE POLICY "Permitir envio publico de solicitacoes"
      ON public.diagnosticos
      FOR INSERT
      TO anon
      WITH CHECK (
        nome IS NOT NULL
        AND btrim(nome) <> ''
        AND empresa IS NOT NULL
        AND btrim(empresa) <> ''
        AND whatsapp IS NOT NULL
        AND btrim(whatsapp) <> ''
        AND nicho IS NOT NULL
        AND btrim(nicho) <> ''
        AND prioridade IS NOT NULL
        AND btrim(prioridade) <> ''
      );
  END IF;
END $$;

COMMIT;

-- ============================================================================
-- Consultas recomendadas de verificação após aplicar no SQL Editor do Supabase:
--
-- SELECT column_name, data_type, is_nullable
-- FROM information_schema.columns
-- WHERE table_schema = 'public' AND table_name = 'diagnosticos'
-- ORDER BY ordinal_position;
--
-- SELECT policyname, roles, cmd, permissive, qual, with_check
-- FROM pg_policies
-- WHERE schemaname = 'public' AND tablename = 'diagnosticos';
-- ============================================================================
