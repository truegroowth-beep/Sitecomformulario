# True Growth — Crescimento Empresarial

Site institucional e captação comercial da **True Growth** (*Crescimento Empresarial — Transforme crescimento em processo.*), estruturado em torno de duas soluções independentes: **Aquisição de Clientes** e **PRV™ (Previsibilidade, Receita e Validação)**.

- **Produção atual (`main`):** https://sitecomformulario-gold.vercel.app
- **Repositório:** https://github.com/truegroowth-beep/Sitecomformulario
- **Branch de produção:** `main` (preservada intacta)
- **Branch de desenvolvimento:** `develop`

## Stack

- **Front-end:** HTML5, CSS3 e JavaScript puro (site estático, sem build step)
- **Tipografia:** Google Fonts (`Bebas Neue` e `DM Sans`)
- **Captação de leads:** formulário único integrado ao Supabase (`POST /rest/v1/diagnosticos`) com redirecionamento contextual para WhatsApp após confirmação
- **Hospedagem e Previews:** Vercel integrada ao GitHub (`vercel[bot]`)

## Estrutura do Projeto

```text
Sitecomformulario/
├── index.html          # Estrutura semântica da landing page e formulário único
├── style.css           # Design tokens (tema escuro + seções claras), layout e responsividade
├── script.js           # Navegação mobile, pré-seleção, validação, Supabase e WhatsApp
├── logo.png            # Logotipo True Growth (447×180)
├── icone3d.png         # Ilustração 3D da seção Hero (825×887)
├── .gitignore          # Exclusões locais (.DS_Store, .vercel, .env*, node_modules)
├── vercel.json         # Cabeçalhos HTTP de segurança na Vercel
├── AGENTS.md           # Regras permanentes de trabalho, segurança e aprovação
├── README.md           # Apresentação e índice da documentação
└── docs/
    ├── PROJECT.md      # Posicionamento, soluções, seções e fluxo de captação
    ├── ARCHITECTURE.md # Arquitetura técnica, arquivos, schema Supabase e backlog
    ├── DEPLOYMENT.md   # GitHub, Vercel, Preview Deployments, Supabase e segurança
    └── CHANGELOG.md    # Histórico de alterações, testes e pendências
```

## Execução Local

Sirva a raiz com um servidor HTTP estático (evitando limitações do protocolo `file://`):

```bash
python3 -m http.server 8080
```

Depois acesse `http://localhost:8080`.

> **Aviso:** o formulário envia diretamente para o endpoint do Supabase configurado em `script.js`. Evite envios fictícios sem alinhamento prévio para não misturar registros de teste com leads reais.

## Documentação

- **[`AGENTS.md`](AGENTS.md)** — Regras permanentes para agentes e contribuidores (branches, segurança, banco de dados, aprovação e testes).
- **[`docs/PROJECT.md`](docs/PROJECT.md)** — Posicionamento da marca, soluções independentes (Aquisição e PRV™), seções e regras do formulário único.
- **[`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)** — Estrutura de `index.html`, `style.css` e `script.js`, schema do Supabase e melhorias planejadas.
- **[`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md)** — Estratégia `main` vs `develop`, Preview Deployments na Vercel, aprovação, segurança e pendências.
- **[`docs/CHANGELOG.md`](docs/CHANGELOG.md)** — Registro cronológico de versões, testes e alterações.
