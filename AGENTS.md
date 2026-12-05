# Regras Permanentes para Agentes e Contribuidores (`AGENTS.md`)

Este arquivo define as diretrizes obrigatórias para qualquer agente de IA ou desenvolvedor que atue neste repositório (Landing Page True Growth — método **PRV™: Previsibilidade, Receita e Validação**).

## 1. Análise Prévia e Preservação
- **Analisar antes de alterar:** leia os arquivos afetados e a documentação em `docs/` antes de propor ou aplicar mudanças.
- **Preservar funcionalidades existentes:** não remova, desative ou altere comportamentos em funcionamento (formulário, animações, navegação, CTAs do WhatsApp) sem solicitação ou autorização explícita.
- **Não duplicar documentação:** consulte `README.md`, `docs/PROJECT.md`, `docs/ARCHITECTURE.md`, `docs/DEPLOYMENT.md` e `docs/CHANGELOG.md` antes de criar novos registros.

## 2. Branches, Preview e Publicação
- **Trabalhar sempre em `develop`:** toda alteração de código, configuração ou documentação deve ser feita na branch `develop` (ou em branch de feature derivada dela).
- **Nunca publicar diretamente na `main`:** a branch `main` representa o site publicado em produção e deve permanecer intacta durante o desenvolvimento.
- **Aprovação obrigatória antes da produção:** não faça merge para `main`, não execute deploy de produção e não altere configurações de produção na Vercel sem **autorização explícita** após avaliação do **Preview Deployment**.

## 3. Banco de Dados, Integrações e Segurança
- **Não modificar banco ou políticas sem autorização:** nunca altere schema, colunas, triggers, políticas RLS ou dados do Supabase sem autorização específica.
- **Não alterar configurações externas sem autorização:** não altere variáveis de ambiente, domínios ou configurações da Vercel e do GitHub sem permissão explícita.
- **Nunca expor credenciais ou segredos:** nunca grave tokens, senhas, chaves privadas (`service_role`, tokens do GitHub/Vercel, strings de conexão) em arquivos, commits, logs ou documentação.

## 4. Documentação e Registro de Mudanças
- **Manter documentação sincronizada:** atualize `README.md`, `docs/PROJECT.md`, `docs/ARCHITECTURE.md` ou `docs/DEPLOYMENT.md` sempre que uma funcionalidade, arquitetura, fluxo ou configuração relevante mudar.
- **Registrar no `docs/CHANGELOG.md`:** toda mudança relevante feita no projeto deve ser registrada em `docs/CHANGELOG.md`.

## 5. Validação e Testes
- **Testar antes de concluir:** valide todas as funcionalidades afetadas (carregamento local ou Preview URL, responsividade, console do navegador, links, cabeçalhos HTTP e comportamento do formulário quando aplicável) antes de considerar qualquer tarefa concluída.
- **Cuidado com dados de teste:** ao validar o formulário enquanto não houver ambiente de staging separado no Supabase, evite envios desnecessários para a tabela de produção sem alinhamento prévio.
