# Arquitetura Técnica — True Growth

## Visão Geral

O projeto é uma aplicação web **estática pura** (Vanilla HTML5, CSS3 e JavaScript ES6+), sem bundler, framework ou servidor backend próprio. O front-end comunica-se diretamente com a API REST (PostgREST) do **Supabase** via `fetch()` e redireciona para o **WhatsApp Web/API** após confirmação do registro.

```text
Navegador (index.html + style.css + script.js)
   │
   ├── Assets estáticos (logo.png, icone3d.png, Google Fonts)
   ├── POST /rest/v1/diagnosticos ──▶ Supabase (oyfitnieqjgujjtnhckt)
   └── window.open(wa.me/5574988010822?text=...) [somente após sucesso HTTP 2xx]
```

## Mapeamento dos Arquivos

### `index.html`
- **Responsabilidade:** markup semântico completo (`<header>`, `<main>`, `<section>`, `<footer>`), metadados de SEO (`<title>`, `<meta name="description">`, `preconnect` para Google Fonts) e estrutura do formulário único (`#lead-form`).
- **Mudança estrutural:** removidos os blocos `<style>` e `<script>` inline anteriores (~520 linhas), centralizando estilos em `style.css` e comportamento em `script.js`.

### `style.css`
- **Responsabilidade:** design tokens em `:root` (paleta escura `#020c07` / `#2dffaa` combinada com seções claras `#f6faf7` / `#ffffff` para contraste e leitura), diferenciação visual entre Aquisição e PRV™, menu mobile (`<= 960px`), responsividade (`960px` e `600px`), estados do formulário/dropdown e suporte a `prefers-reduced-motion`.
- **Limpeza técnica:** removidos seletores legados órfãos e conflitos de `!important` da versão anterior.

### `script.js`
- **Responsabilidade:** módulo único em IIFE executado após o carregamento do DOM (`defer` + `DOMContentLoaded`):
  - `initHeroParticles()`: anima partículas orbitais `.hp1`, `.hp2`, `.hp3` no SVG do hero (respeitando `prefers-reduced-motion`).
  - `initScrollReveal()`: `IntersectionObserver` aplicando `.fade-up.visible`.
  - `initNavigation()`: toggle do menu mobile (`#nav-toggle` / `#nav-mobile`) e destaque da seção ativa na navbar.
  - `initServiceSelect()`: dropdown acessível (`aria-expanded`, `role="listbox"`, `role="option"`, navegação por setas/`Enter`/`Esc`) sincronizado com botões `[data-preselect]` das seções.
  - `initForm()`: máscara e validação de WhatsApp brasileiro (`isValidBrazilianWhatsApp`), validação dos 5 campos obrigatórios, envio `POST` para o Supabase (`enviarDiagnostico`) e abertura do WhatsApp (`buildWhatsAppUrl`) somente após confirmação do salvamento.

### `vercel.json`
- Configura cabeçalhos HTTP de segurança (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) sem alterar roteamento ou build estático.

## Integração com Supabase e Estado do Schema

- **Projeto:** `oyfitnieqjgujjtnhckt.supabase.co` usando chave pública `SUPABASE_ANON_KEY` (`sb_publishable_...`), preservada sem alterações.
- **Inspeção de colunas via leitura `HEAD`/`GET ...?limit=0` (2026-12-05):**
  - **Colunas existentes (`HTTP 200`):** `id`, `created_at`, `nome`, `nicho`, `whatsapp`, `funcionarios`, `comercial`, `faturamento`, `dor`.
  - **Colunas ausentes (`HTTP 400`):** `empresa`, `servico`, `solucao`, `interesse`, `como_podemos_ajudar`.
- **Payload enviado pelo novo formulário (`script.js`):**
  - `{ nome, empresa, whatsapp, nicho, servico }`
  - `nicho` preserva a coluna existente para armazenar o **Segmento da empresa**.
  - **Ação pendente no Supabase (requer autorização explícita):** adicionar as colunas `empresa` e `servico` na tabela `diagnosticos`:
    ```sql
    ALTER TABLE public.diagnosticos
      ADD COLUMN IF NOT EXISTS empresa text,
      ADD COLUMN IF NOT EXISTS servico text;
    ```
  - Enquanto essas duas colunas não forem criadas no banco, o envio real retornará `HTTP 400` (`PGRST204`) e o front-end exibirá mensagem de erro sem abrir o WhatsApp, preservando a integridade do fluxo.

## Melhorias Futuras Recomendadas (Backlog)

1. Otimizar `icone3d.png` (~593 KB) para WebP/AVIF com fallback PNG.
2. Adicionar `favicon`, Open Graph (`og:*`), `robots.txt` e `sitemap.xml`.
3. Adicionar `Content-Security-Policy` em `vercel.json` após validação final de fontes e domínios permitidos.
4. Implementar proteção anti-spam no formulário (ex.: Cloudflare Turnstile + Vercel Serverless Function como proxy) e separação de ambiente staging/produção no Supabase.
5. Criar páginas reais de Política de Privacidade e Termos de Uso.
