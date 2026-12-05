# Changelog

Todas as alterações relevantes deste projeto são documentadas neste arquivo.
Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## [Unreleased] — Branch `develop`

### Added
- Reestruturação completa da landing page em `index.html`, `style.css` e `script.js` mantendo as integrações existentes:
  - Novo posicionamento da marca: **TRUE GROWTH — Crescimento Empresarial — Transforme crescimento em processo.**
  - Apresentação de duas soluções independentes (**Aquisição de Clientes** e **PRV™ — Previsibilidade, Receita e Validação**), sem exigência de faturamento mínimo de R$ 100 mil/mês e sem contratação conjunta obrigatória.
  - Seção completa de **Aquisição de Clientes** (`#aquisicao`) com tráfego pago multicanal (Meta Ads, Google Ads, YouTube Ads, TikTok Ads e outras plataformas), conteúdo estratégico, desenvolvimento de criativos, gestão/otimização e 3 opções comerciais sem exibição de preços (**Conteúdo Estratégico**, **Performance**, **Aquisição Integrada**).
  - Seção completa do **PRV™ — Previsibilidade, Receita e Validação** (`#prv`) com 9 possíveis frentes conforme diagnóstico e bloco **Resultado esperado**.
  - Seção **Como Trabalhamos** (`#como-trabalhamos`) com 4 etapas independentes da solução contratada.
  - **Formulário único universal** (`#lead-form` em `#formulario`) com 5 campos obrigatórios (`nome`, `empresa`, `whatsapp`, `nicho`, `servico`), pré-seleção automática via botões `data-preselect` nas seções e livre alteração pelo visitante.
  - Máscara e validação de WhatsApp brasileiro com DDD, tratamento acessível de teclado/ARIA no campo **Como podemos ajudar?** e menu mobile responsivo (`#nav-toggle` / `#nav-mobile`).
  - Fluxo pós-envio: abertura do WhatsApp (`5574988010822`) com mensagem contextualizada **somente após confirmação de salvamento no Supabase** (se o envio falhar, exibe erro sem abrir o WhatsApp).
- Seções claras (`#solucoes` e `#como-trabalhamos`) alternadas com a identidade escura verde/preto para contraste e legibilidade.
- Criado `AGENTS.md` na raiz e documentação inicial (`README.md`, `docs/PROJECT.md`, `docs/ARCHITECTURE.md`, `docs/DEPLOYMENT.md`, `docs/CHANGELOG.md`), `.gitignore` e `vercel.json`.

### Changed
- Consolidados todos os estilos anteriormente inline em `index.html` para `style.css` e toda a lógica JS anteriormente inline para `script.js`.
- Removidas métricas/percentuais sem fonte comprovada (`+120`, `100k+`, `+340%`, `+68%`, `3x`, `-40%`), depoimentos genéricos não verificados (`Marcos Ferreira`, `Ana Carvalho`, `Ricardo Lima`), termos genéricos (`360°`, garantia de resultados) e perguntas de faturamento/porte no formulário.
- Atualizados `README.md`, `docs/PROJECT.md`, `docs/ARCHITECTURE.md` e `docs/CHANGELOG.md` para refletir o novo posicionamento, formulário único e estado técnico.

### Verified
- Auditoria estática via Python (`html.parser` + regex): todas as âncoras internas e opções `data-preselect` conferem com os IDs e opções do dropdown; zero estilos/scripts inline em `index.html`; zero menções aos termos removidos (`100k`, `Processo, Resultado e Vendas`, `360`, percentuais não comprovados, `faturamento`).
- Simulação DOM em `jsc` (`JavaScriptCore`): validados pré-seleção, bloqueio de campos vazios, rejeição de WhatsApp inválido, máscara `(11) 99999-8888`, bloqueio da abertura do WhatsApp quando o Supabase retorna erro e abertura contextual do WhatsApp apenas após retorno `ok` do Supabase.
- Inspeção somente leitura no Supabase (`HEAD`/`GET ?limit=0`): confirmadas colunas existentes (`id`, `created_at`, `nome`, `nicho`, `whatsapp`, `funcionarios`, `comercial`, `faturamento`, `dor` — `HTTP 200`) e ausência atual de `empresa` e `servico` (`HTTP 400`).

### Pending
- **Supabase (obrigatório antes do teste real do formulário):** autorizar e executar a adição das colunas `empresa` (`text`) e `servico` (`text`) na tabela `public.diagnosticos` (além de auditar políticas RLS no painel).
- **Validação visual em navegador real:** inspeção visual e de responsividade em Chrome/dispositivos reais (não executada automaticamente porque `DevToolsActivePort` do Chrome não estava ativo no ambiente).
- **Envio para Preview e Produção:** após revisão local na branch `develop`, autorizar `git push origin develop` para gerar novo Preview Deployment na Vercel; não fazer merge para `main` sem aprovação explícita.

## [Histórico Base em `main`]

### 2026-04-17 (`f75ea4c`)
- Remoção dos campos `funcionarios`, `comercial` e `dor` do formulário em `index.html` e do payload enviado ao Supabase.

### 2026-04-09 (`dbd6408`, `e5a9f83`, `838e4e9`)
- Reestruturação do formulário em duas colunas, ajustes de estilo em `style.css` e atualização de `script.js`.

### 2026-04-06 (`5063517`)
- Publicação inicial dos arquivos estáticos (`index.html`, `style.css`, `script.js`, `logo.png`, `icone3d.png`).
