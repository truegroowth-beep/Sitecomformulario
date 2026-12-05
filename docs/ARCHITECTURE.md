# Arquitetura Técnica — True Growth

## Visão Geral

Aplicação web **estática pura** (HTML5, CSS3 e JavaScript ES6+), sem bundler ou backend próprio. O front-end comunica-se diretamente com a API REST (PostgREST) do **Supabase** via `fetch()` e abre o **WhatsApp** somente após confirmação de persistência.

```text
Navegador (index.html + style.css + script.js)
   │
   ├── Assets estáticos (logo.png, icone3d.png, Google Fonts)
   ├── POST /rest/v1/diagnosticos ──▶ Supabase (oyfitnieqjgujjtnhckt)
   └── window.open(wa.me/5574988010822?text=...) [somente após HTTP 2xx]
```

## Mapeamento dos Arquivos

### `index.html`
- Markup semântico (`<header>`, `<main>`, `<section>`, `<footer>`) seguindo a narrativa: Hero (`#inicio`) → Desafios (`#desafios`) → Como Atuamos (`#solucoes`) → Aquisição (`#aquisicao`) → PRV™ (`#prv`) → Como Trabalhamos (`#como-trabalhamos`) → Formulário Universal (`#formulario`) → CTA Final (`#contato`).
- Zero blocos `<style>` ou `<script>` inline.

### `style.css`
- Paleta escura True Growth (`#020c07` / `#06120c` + `#2dffaa`) alternada com seções claras (`#f6faf7` / `#ffffff`) para ritmo de leitura e contraste.
- Diferenciação visual entre Aquisição (card claro / seção branca) e PRV™ (card escuro executivo / seção escura com bloco claro de Resultado Esperado).
- Responsividade para `<= 960px` (incluindo menu mobile `#nav-toggle` / `#nav-mobile`) e `<= 600px`, além de `prefers-reduced-motion`.

### `script.js`
- `initHeroParticles()`: partículas orbitais `.hp1`, `.hp2`, `.hp3` no SVG do hero.
- `initScrollReveal()`: `IntersectionObserver` em `.desafio-card`, `.solucao-card`, `.pacote-card`, `.pstep`, `.prv-resultado-box`.
- `initNavigation()`: menu mobile e destaque da seção ativa no scroll.
- `initNeedSelect()`: dropdown acessível (`role="listbox"`, `role="option"`, ARIA e navegação por teclado) para `.select-bar[data-name="necessidade"]` integrado aos gatilhos `[data-preselect]`.
- `initForm()`: máscara/validação de WhatsApp brasileiro, validação dos 5 campos obrigatórios, envio `POST` ao Supabase (`enviarDiagnostico`) e abertura contextual do WhatsApp (`buildWhatsAppUrl`) somente após sucesso.

### `vercel.json`
- Cabeçalhos HTTP de segurança (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) sem alterar roteamento ou build estático.

## Integração com Supabase e Estado do Schema

- **Projeto:** `oyfitnieqjgujjtnhckt.supabase.co` com chave pública `SUPABASE_ANON_KEY` preservada.
- **Inspeção somente leitura (`HEAD`/`GET ...?limit=0` em 2026-12-05):**
  - **Colunas existentes (`HTTP 200`):** `id`, `created_at`, `nome`, `nicho`, `whatsapp`, `funcionarios`, `comercial`, `faturamento`, `dor`.
  - **Colunas ausentes (`HTTP 400`):** `empresa`, `necessidade`, `servico`, `solucao`, `interesse`, `como_podemos_ajudar`.
- **Payload enviado pelo formulário universal:** `{ nome, empresa, whatsapp, nicho, necessidade }`.
  - `nicho` reutiliza a coluna existente para armazenar o **Segmento da empresa**.
  - `faturamento` é omitido (preservando registros antigos e evitando preenchimento fictício; no código anterior já aceitava `null`).
- **Alteração necessária no Supabase (aguardando autorização explícita):**
  ```sql
  ALTER TABLE public.diagnosticos
    ADD COLUMN IF NOT EXISTS empresa text,
    ADD COLUMN IF NOT EXISTS necessidade text;
  ```
  Enquanto essas colunas não existirem na tabela `diagnosticos`, envios reais retornarão `HTTP 400` e o formulário exibirá mensagem de erro sem abrir o WhatsApp.
