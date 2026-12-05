# Changelog

Todas as alterações relevantes deste projeto são documentadas neste arquivo.
Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## [Unreleased] — Branch `develop`

### Added
- Criado `AGENTS.md` na raiz com regras permanentes de governança, preservação de código/banco, segurança, uso da branch `develop`, exigência de aprovação antes da produção e atualização contínua da documentação.
- Criada a branch `develop` a partir do commit `f75ea4c` de `main`, mantendo `main` intacta.
- Estrutura completa de documentação em Markdown:
  - `README.md`
  - `docs/PROJECT.md`
  - `docs/ARCHITECTURE.md`
  - `docs/DEPLOYMENT.md`
  - `docs/CHANGELOG.md`
- Arquivo `.gitignore` para arquivos de sistema (`.DS_Store`), editores, `.vercel`, `.env*`, `node_modules/` e logs.
- Arquivo `vercel.json` com cabeçalhos HTTP de segurança (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).

### Changed
- Corrigidas todas as referências ao significado oficial do método **PRV™** para **Previsibilidade, Receita e Validação** em `README.md`, `AGENTS.md`, `docs/PROJECT.md`, `docs/ARCHITECTURE.md`, `docs/DEPLOYMENT.md` e `docs/CHANGELOG.md` (mantendo `index.html` intacto nesta etapa e registrando a pendência de alinhamento de copy no HTML).
- Padronizados `README.md`, `docs/PROJECT.md` e `docs/DEPLOYMENT.md` para evitar duplicação com `docs/ARCHITECTURE.md` e incluir identidade/posicionamento da True Growth, fluxo completo de captação, distinção de identidades (`truegroowth@gmail.com` vs `truegroowth-beep` vs `yurigonzagaweb-prog`) e procedimentos de segurança e variáveis de ambiente.

### Verified (Auditoria e Inspeção Somente Leitura — 2026-12-05)
- **GitHub:** confirmado remoto `truegroowth-beep/Sitecomformulario` (`PUBLIC`, branch padrão `main`), histórico de 5 commits diretos e ausência de PRs ou proteção de branch visível; identificada restrição de permissão local (`yurigonzagaweb-prog` possui apenas `READ`, bloqueando `git push` com `HTTP 403`).
- **Vercel:** confirmada integração ativa via `vercel[bot]` no GitHub; produção publicada em `https://sitecomformulario-gold.vercel.app` (`HTTP 200`, deployment `4396069701` do commit `f75ea4c`); `vercel` CLI não instalada localmente.
- **Supabase:** inspeção somente leitura no endpoint `oyfitnieqjgujjtnhckt.supabase.co/rest/v1/diagnosticos` retornou `HTTP 200` com `content-range: */0` e esquema OpenAPI vazio (`paths: []`) para `anon`. Verificação completa de RLS e constraints `NOT NULL` pendente no painel do Supabase.

### Pending
- Conceder permissão `Write` para `yurigonzagaweb-prog` no repositório (ou autenticar conta `truegroowth-beep`) para executar `git push -u origin develop` e validar o Preview Deployment na Vercel.
- Configurar Branch Protection na `main` no GitHub.
- Validar políticas RLS e schema da tabela `diagnosticos` no painel do Supabase.

## [Histórico Base em `main`]

### 2026-04-17 (`f75ea4c`)
- Remoção dos campos `funcionarios`, `comercial` e `dor` do formulário em `index.html` e do payload enviado ao Supabase.

### 2026-04-09 (`dbd6408`, `e5a9f83`, `838e4e9`)
- Reestruturação do formulário em duas colunas, ajustes de estilo em `style.css` e atualização de `script.js`.

### 2026-04-06 (`5063517`)
- Publicação inicial dos arquivos estáticos (`index.html`, `style.css`, `script.js`, `logo.png`, `icone3d.png`).
