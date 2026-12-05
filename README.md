# True Growth — Landing Page PRV™

Landing page institucional e formulário de diagnóstico comercial da **True Growth**, estruturada em torno do método **PRV™ (Previsibilidade, Receita e Validação)** para empresas com faturamento a partir de `100k+/mês`.

- **Produção atual:** https://sitecomformulario-gold.vercel.app
- **Repositório:** https://github.com/truegroowth-beep/Sitecomformulario
- **Branch de produção:** `main` (preservada intacta)
- **Branch de desenvolvimento:** `develop`

## Stack

- **Front-end:** HTML5, CSS3 e JavaScript puro (site estático, sem build step)
- **Tipografia:** Google Fonts (`Bebas Neue` e `DM Sans`)
- **Captação de leads:** API REST (PostgREST) do Supabase (`POST /rest/v1/diagnosticos`) + CTAs para WhatsApp
- **Hospedagem e Previews:** Vercel integrada ao GitHub (`vercel[bot]`)

## Estrutura do Projeto

```text
Sitecomformulario/
├── index.html          # Estrutura da página, CSS inline (formulário/FAQ/hero) e script do formulário
├── style.css           # Folha de estilos principal, tokens de tema e regras responsivas
├── script.js           # Animações de scroll (IntersectionObserver) e destaque da navegação
├── logo.png            # Logotipo True Growth (447×180)
├── icone3d.png         # Ilustração 3D da seção Hero (825×887)
├── .gitignore          # Exclusões locais (.DS_Store, .vercel, .env*, node_modules)
├── vercel.json         # Cabeçalhos HTTP de segurança na Vercel
├── AGENTS.md           # Regras permanentes de trabalho, segurança e aprovação
├── README.md           # Apresentação e índice da documentação
└── docs/
    ├── PROJECT.md      # Objetivo, identidade, público-alvo, funcionalidades e formulário
    ├── ARCHITECTURE.md # Arquitetura técnica, auditoria do código e integração Supabase
    ├── DEPLOYMENT.md   # GitHub, Vercel, Preview Deployments, Supabase e segurança
    └── CHANGELOG.md    # Histórico de alterações, auditorias e pendências
```

## Execução Local

Sirva a raiz com um servidor HTTP estático (evitando limitações do protocolo `file://`):

```bash
python3 -m http.server 8080
```

Depois acesse `http://localhost:8080`.

> **Aviso:** o formulário em `index.html` envia diretamente para o endpoint do Supabase configurado no arquivo. Não realize envios de teste sem alinhamento prévio para não misturar registros de homologação com leads reais.

## Documentação

- **[`AGENTS.md`](AGENTS.md)** — Regras permanentes para agentes e contribuidores (branches, segurança, banco de dados, aprovação e testes).
- **[`docs/PROJECT.md`](docs/PROJECT.md)** — Objetivo do site, posicionamento True Growth / PRV™ (Previsibilidade, Receita e Validação), público-alvo, seções e fluxo de captação.
- **[`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)** — Arquitetura técnica, diagnóstico de HTML/CSS/JS, estado do Supabase e melhorias planejadas.
- **[`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md)** — Estratégia `main` vs `develop`, Preview Deployments na Vercel, aprovação, segurança e pendências.
- **[`docs/CHANGELOG.md`](docs/CHANGELOG.md)** — Registro cronológico de versões, auditorias e alterações.
