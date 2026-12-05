# Arquitetura Técnica — True Growth PRV™

## Visão Geral

O projeto é uma aplicação web **estática pura** (Vanilla HTML/CSS/JS) da landing page **PRV™ (Previsibilidade, Receita e Validação)**, sem bundler, framework ou servidor backend próprio. O front-end comunica-se diretamente com o **Supabase PostgREST** via `fetch()`.

```text
Navegador (index.html + style.css + script.js)
   │
   ├── Assets estáticos (logo.png, icone3d.png, Google Fonts)
   └── POST /rest/v1/diagnosticos ──▶ Supabase (projeto oyfitnieqjgujjtnhckt)
```

## Mapeamento dos Arquivos

### `index.html`
- **Responsabilidade:** markup completo da landing page, estilos específicos do formulário/FAQ/hero-3d (bloco `<style>` nas linhas 9–404) e scripts inline (linhas 892–1017).
- **Scripts inline atuais:**
  - Animação orbital das partículas `.hp1`, `.hp2`, `.hp3` no SVG do hero.
  - Integração com Supabase (`enviarDiagnostico(dados)`).
  - Controle de clique do formulário (`#btn-submit`), dropdown customizado (`.select-bar`) e acordeão do FAQ (`.faq-q`).

### `style.css`
- **Responsabilidade:** design tokens em `:root`, layout global e responsivo (`960px` e `600px`), componentes visuais e animações CSS.
- **Observações técnicas da auditoria:**
  - Possui seletores legados não utilizados no HTML atual (`.hero-circle`, `.card-float`, `.pill`, `.secao-3d-pills`, `.btn-ghost`).
  - Contém regras duplicadas/concorrentes com o `<style>` inline de `index.html` (`.form-layout`, `.form-box`, `.fade-up`, media queries).
  - Em `max-width: 960px`, `.nav-links { display: none; }` oculta toda a navegação sem fallback mobile.

### `script.js`
- **Responsabilidade:** `IntersectionObserver` para animação `.fade-up` e destaque de seção ativa no scroll.
- **Observações técnicas da auditoria:**
  - Contém código morto (linhas 7–42) buscando `.p1`, `.p2`, `.p3`, substituídos por `.hp1`, `.hp2`, `.hp3` no script inline de `index.html`.
  - Injeta um `<style>` via JS para `.fade-up`, duplicando a regra de `style.css`.

### `vercel.json`
- Adicionado na branch `develop` com cabeçalhos HTTP de segurança (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) sem alterar roteamento ou comportamento de build estático.
- **Nota sobre CSP (`Content-Security-Policy`):** não incluída nesta etapa porque `index.html` ainda utiliza `<style>` e `<script>` inline, Google Fonts externas e SVG `data:` URI em `body::before`. Deve ser adicionada após a consolidação de CSS/JS em arquivos externos.

## Integração com Supabase (Estado Verificado)

- **Projeto configurado em `index.html`:** `oyfitnieqjgujjtnhckt.supabase.co` via chave pública (`SUPABASE_ANON_KEY`, formato `sb_publishable_...`). Nenhuma credencial foi alterada ou copiada para a documentação.
- **Endpoint utilizado:** `POST /rest/v1/diagnosticos` com `Prefer: return=minimal`.
- **Inspeção somente leitura realizada em 2026-12-05:**
  - `HEAD /rest/v1/diagnosticos?select=id` com `Prefer: count=exact` retornou `HTTP/2 200` e `content-range: */0` (zero registros legíveis pela role `anon`).
  - `GET /rest/v1/` retornou esquema OpenAPI vazio (`paths: []`, sem exposição de definição da tabela `diagnosticos`).
- **Pendências de verificação no painel do Supabase (sem acesso administrativo local):**
  1. Confirmar que as políticas de RLS de `diagnosticos` permitem **apenas `INSERT`** para `anon` (e bloqueiam `SELECT`, `UPDATE` e `DELETE`).
  2. Confirmar se as colunas removidas no commit `f75ea4c` (`funcionarios`, `comercial`, `dor`) aceitam `NULL` no banco, evitando erro 400 nos envios atuais.
  3. Avaliar separação entre dados de teste (Preview) e leads reais (Produção), além de proteção anti-spam (honeypot / Cloudflare Turnstile / Edge Function).

## Melhorias Arquiteturais Planejadas (Somente após aprovação)

1. Consolidar todo CSS em `style.css` e todo JS em `script.js`, removendo blocos inline e código morto.
2. Envolver os campos de diagnóstico em `<form>` semântico, com acessibilidade ARIA no `.select-bar` e no FAQ.
3. Implementar menu mobile para viewports `<= 960px` e corrigir contraste de `--txt-muted`.
4. Otimizar `icone3d.png` (~593 KB) para WebP/AVIF, adicionar metadados completos de SEO (Open Graph, `meta description`, `canonical`, favicon, `robots.txt`, `sitemap.xml`) e alinhar `<title>`/copy do `index.html` à definição oficial do **PRV™ (Previsibilidade, Receita e Validação)**.
