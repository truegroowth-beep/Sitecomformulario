# True Growth — Crescimento Empresarial

Site institucional da **True Growth** (*Crescimento Empresarial — Transforme crescimento em processo.*), estruturado para apresentar os desafios do crescimento empresarial e as duas alavancas independentes de atuação: **Aquisição de Clientes** e **PRV™ (Previsibilidade, Receita e Validação)**.

- **Produção atual (`main`):** https://sitecomformulario-gold.vercel.app
- **Repositório:** https://github.com/truegroowth-beep/Sitecomformulario
- **Branch de produção:** `main` (preservada intacta)
- **Branch de desenvolvimento:** `develop`

## Stack

- **Front-end:** HTML5, CSS3 e JavaScript puro (site estático, sem build step)
- **Tipografia:** Google Fonts (`Bebas Neue` e `DM Sans`)
- **Captação:** formulário universal integrado ao Supabase (`POST /rest/v1/diagnosticos`) com redirecionamento contextual para WhatsApp após confirmação
- **Hospedagem e Previews:** Vercel integrada ao GitHub (`vercel[bot]`)

## Estrutura do Projeto

```text
Sitecomformulario/
├── index.html          # Narrativa estratégica, seções claras/escuras e formulário universal
├── style.css           # Design tokens, contraste claro/escuro e responsividade
├── script.js           # Navegação, pré-seleção de necessidades, validação, Supabase e WhatsApp
├── logo.png            # Logotipo True Growth (447×180)
├── icone3d.png         # Ilustração 3D da seção Hero (825×887)
├── .gitignore          # Exclusões locais (.DS_Store, .vercel, .env*, node_modules)
├── vercel.json         # Cabeçalhos HTTP de segurança na Vercel
├── AGENTS.md           # Regras permanentes de trabalho, segurança e aprovação
├── README.md           # Apresentação e índice da documentação
└── docs/
    ├── PROJECT.md      # Posicionamento, narrativa, soluções e formulário universal
    ├── ARCHITECTURE.md # Arquitetura técnica, arquivos, schema Supabase e SQL pendente
    ├── DEPLOYMENT.md   # GitHub, Vercel, Preview Deployments, Supabase e segurança
    └── CHANGELOG.md    # Histórico de alterações, testes e pendências
```

## Execução Local

```bash
python3 -m http.server 8080
```

Acesse `http://localhost:8080`.

> **Aviso:** o formulário envia para o endpoint do Supabase configurado em `script.js`. Evite envios de teste desnecessários na base de produção.

## Documentação

- **[`AGENTS.md`](AGENTS.md)** — Regras permanentes para agentes e contribuidores.
- **[`docs/PROJECT.md`](docs/PROJECT.md)** — Posicionamento, desafios do crescimento, soluções independentes e formulário universal.
- **[`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)** — Estrutura técnica, integrações e alterações de schema pendentes no Supabase.
- **[`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md)** — Estratégia `main` vs `develop`, Preview Deployments na Vercel, aprovação e segurança.
- **[`docs/CHANGELOG.md`](docs/CHANGELOG.md)** — Histórico cronológico de alterações, testes e pendências.
