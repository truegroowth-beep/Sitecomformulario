# True Growth — Landing Page PRV™️

Landing page institucional e formulário de diagnóstico comercial da **True Growth**, baseada no método **PRV™️ (Processo, Resultado e Vendas)**.

- **Produção atual:** https://sitecomformulario-gold.vercel.app
- **Repositório:** https://github.com/truegroowth-beep/Sitecomformulario
- **Branch de produção:** `main` (preservada intacta)
- **Branch de desenvolvimento:** `develop`

## Stack

- **Front-end:** HTML5, CSS3 e JavaScript puro (site estático, sem build step)
- **Tipografia:** Google Fonts (`Bebas Neue` e `DM Sans`)
- **Persistência de leads:** API REST (PostgREST) do Supabase (`POST /rest/v1/diagnosticos`)
- **Hospedagem e Previews:** Vercel integrada ao GitHub (`vercel[bot]`)

## Estrutura do Repositório

```text
Sitecomformulario/
├── index.html          # Estrutura da página, estilos inline do formulário/FAQ e script do formulário
├── style.css           # Estilos principais, variáveis de tema e regras responsivas
├── script.js           # Animações de scroll (IntersectionObserver) e destaque da navegação
├── logo.png            # Logotipo True Growth (447×180)
├── icone3d.png         # Ilustração 3D da seção Hero (825×887)
├── .gitignore          # Exclusões locais (.DS_Store, .vercel, .env*, node_modules)
├── vercel.json         # Cabeçalhos de segurança HTTP na Vercel
├── README.md           # Visão geral do projeto
└── docs/
    ├── PROJECT.md      # Objetivo de negócio, seções e regras do formulário
    ├── ARCHITECTURE.md # Arquitetura técnica, fluxos e pontos de melhoria
    ├── DEPLOYMENT.md   # Fluxo GitHub ↔ Vercel, Preview Deployments e pendências
    └── CHANGELOG.md    # Histórico de alterações e auditorias
```

## Execução Local

Por ser um projeto estático puro, basta servir a raiz com qualquer servidor HTTP local (evitando restrições de `file://`):

```bash
python3 -m http.server 8080
```

Acesse `http://localhost:8080` no navegador.

> **Atenção:** o formulário em `index.html` envia requisições diretamente para o endpoint do Supabase configurado no arquivo. Evite enviar dados fictícios em testes até haver separação de ambiente ou filtro de homologação.

## Fluxo de Trabalho (Desenvolvimento → Preview → Produção)

1. Toda alteração deve ocorrer na branch `develop` (ou em branches derivadas dela).
2. Cada push em `develop` ou Pull Request para `main` deve gerar um **Preview Deployment** na Vercel.
3. **Nenhuma alteração é publicada na `main` (produção)** sem validação no preview e autorização explícita.

Consulte [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) para detalhes de configuração e pendências atuais.
