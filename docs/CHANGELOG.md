# Changelog

Todas as alterações relevantes deste projeto são documentadas neste arquivo.
Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## [Unreleased] — Branch `develop`

### Added
- Reestruturação estratégica da narrativa e copy da True Growth em `index.html`, `style.css` e `script.js`:
  - Posicionamento **TRUE GROWTH — Crescimento Empresarial — Transforme crescimento em processo.** com tese central focada em duas alavancas independentes (**Aquisição de Clientes** e **PRV™ — Previsibilidade, Receita e Validação**).
  - Hero (`#inicio`) com foco nos desafios do crescimento, CTA principal **"Entenda como podemos ajudar"** (`#desafios`) e secundário **"Fale com a True Growth"** (`#formulario`).
  - Nova seção **O que impede uma empresa de crescer?** (`#desafios`, fundo claro) apresentando os 4 obstáculos antes das soluções.
  - Seção **Como a True Growth atua** (`#solucoes`) apresentando **Solução 01 — Aquisição de Clientes** e **Solução 02 — PRV™** com contraste visual distinto.
  - Seção **Aquisição em mais detalhes** (`#aquisicao`, fundo branco) com 3 modalidades comerciais sem preços (**Conteúdo Estratégico**, **Performance**, **Aquisição Integrada**) e CTA **"Vamos entender o que sua empresa precisa?"**.
  - Seção **PRV™ em mais detalhes** (`#prv`) com 8 componentes e bloco **Resultado esperado**.
  - Seção **Como Trabalhamos** (`#como-trabalhamos`, fundo claro) com 4 etapas independentes da solução contratada.
  - **Formulário Universal** (`#formulario`, *"O que sua empresa precisa melhorar neste momento?"*) com 5 campos obrigatórios (`nome`, `empresa`, `whatsapp`, `nicho`, `necessidade`), 6 opções orientadas a necessidade/dor, pré-seleção via `data-preselect`, máscara/validação de WhatsApp brasileiro e abertura contextual do WhatsApp (`5574988010822`) somente após confirmação do Supabase.
  - Seção final **Chamada para ação** (`#contato`) com botão **"Vamos conversar"** para `#formulario`.
- Estrutura inicial de governança e deploy na `develop`: `AGENTS.md`, `README.md`, `docs/*`, `.gitignore` e `vercel.json`.

### Changed
- Consolidado CSS inline para `style.css` e JS inline para `script.js`; implementado menu mobile responsivo (`#nav-toggle` / `#nav-mobile`).
- Removidas referências antigas a faturamento mínimo (`100k+`), `"Processo, Resultado e Vendas"`, métricas/percentuais sem fonte (`+120`, `+340%`, `+68%`, `3x`, `-40%`), depoimentos genéricos não verificados (`Marcos Ferreira`, `Ana Carvalho`, `Ricardo Lima`), termos genéricos (`360°`, garantia de resultados) e perguntas de faturamento/orçamento/porte.
- Atualizados `README.md`, `docs/PROJECT.md`, `docs/ARCHITECTURE.md` e `docs/CHANGELOG.md` para refletir a narrativa definitiva e o schema do formulário universal.

### Verified
- Auditoria estática Python (`html.parser` + regex): todas as âncoras e `data-preselect` validados; chaves CSS balanceadas; zero `<style>`/`<script>` inline; zero termos proibidos (`100k`, `faturamento`, `orçamento`, `Processo, Resultado e Vendas`, `360`, percentuais sem fonte, depoimentos antigos).
- Simulação DOM em `jsc` (`JavaScriptCore`): validados pré-seleção para Aquisição e PRV™, alteração manual da seleção, bloqueio de campos vazios, rejeição de WhatsApp inválido, máscara `(11) 99999-8888`, não abertura do WhatsApp quando o Supabase retorna erro e abertura contextual do WhatsApp apenas após retorno `ok` com payload `{ nome, empresa, whatsapp, nicho, necessidade }`.
- Inspeção somente leitura no Supabase (`HEAD`/`GET ?limit=0`): confirmadas colunas existentes (`id`, `created_at`, `nome`, `nicho`, `whatsapp`, `funcionarios`, `comercial`, `faturamento`, `dor` — `HTTP 200`) e ausência de `empresa` e `necessidade` (`HTTP 400`).

### Pending
- **Supabase (autorização necessária):** adicionar as colunas `empresa` (`text`) e `necessidade` (`text`) na tabela `public.diagnosticos` e auditar políticas RLS no painel.
- **Validação em navegador real:** inspeção visual/console no Chrome/dispositivos reais (`chrome_devtools` indisponível porque `DevToolsActivePort` não estava ativo).
- **Preview e Produção:** após revisão local na `develop`, autorizar `git push origin develop` para atualizar o Preview Deployment na Vercel; manter `main` e produção intactas até aprovação explícita.

## [Histórico Base em `main`]

### 2026-04-17 (`f75ea4c`)
- Remoção dos campos `funcionarios`, `comercial` e `dor` do formulário em `index.html` e do payload enviado ao Supabase.

### 2026-04-09 (`dbd6408`, `e5a9f83`, `838e4e9`)
- Reestruturação do formulário em duas colunas, ajustes de estilo em `style.css` e atualização de `script.js`.

### 2026-04-06 (`5063517`)
- Publicação inicial dos arquivos estáticos (`index.html`, `style.css`, `script.js`, `logo.png`, `icone3d.png`).
