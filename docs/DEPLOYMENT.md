# Deploy, Ambientes e Integrações — True Growth PRV™

Projeto da landing page **PRV™ (Previsibilidade, Receita e Validação)** da True Growth.

## 1. Repositório GitHub e Governança de Acessos

- **Repositório:** `https://github.com/truegroowth-beep/Sitecomformulario` (`PUBLIC`)
- **Conta Google de referência (True Growth):** `truegroowth@gmail.com` — utilizada como referência administrativa nos serviços da True Growth (GitHub, Vercel e Supabase).
- **Distinção entre identidades e permissões:**
  - **Propriedade no GitHub:** pertence à conta pessoal **`truegroowth-beep`** (`owner`), vinculada ao e-mail `truegroowth@gmail.com`.
  - **Ambiente local atual:** o `gh` CLI / Git local está autenticado na conta **`yurigonzagaweb-prog`**, que possui apenas permissão `READ` (`pull: true`, `push: false`) no repositório.
  - Ter acesso à conta Google de referência não concede escrita automática no repositório enquanto o Git local autenticar com outra conta GitHub sem permissão de colaborador.

## 2. Estratégia de Branches

### Branch `main` (Produção)
- **Papel:** código estável e publicado em produção (`defaultBranchRef`).
- **Estado atual:** preservada integralmente no commit `f75ea4c` (`Update index.html`, 2026-04-17).
- **Regra:** nenhum commit ou `git push` deve ser feito diretamente em `main`. Toda promoção para `main` exige Pull Request após validação em Preview e aprovação explícita.

### Branch `develop` (Desenvolvimento)
- **Papel:** branch contínua de trabalho para evolução de código, configurações e documentação antes de ir para produção.
- **Estado atual:** criada localmente a partir de `main` (`f75ea4c`), contendo apenas documentação, `.gitignore` e `vercel.json`, ainda pendente de envio ao remoto até a liberação de permissão `Write`.

## 3. Vercel e Funcionamento dos Preview Deployments

- **Integração ativa:** confirmada via API de Deployments do GitHub por meio do bot `vercel[bot]`, vinculado ao escopo `truegroowth-beeps-projects`.
- **URL de produção atual:** `https://sitecomformulario-gold.vercel.app` (deployment `4396069701` do commit `f75ea4c`, `HTTP/2 200`, `server: Vercel`).
- **Como os Preview Deployments funcionam:**
  - Commits na **Production Branch** (`main`) atualizam o site publicado em produção.
  - Commits em qualquer outra branch (como `develop` ou `feat/*`) ou em Pull Requests para `main` disparam automaticamente um **Preview Deployment** na Vercel com URL isolada, sem afetar a URL de produção.
- **Configuração `vercel.json`:**
  - Define cabeçalhos HTTP de segurança (`X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`) sem alterar roteamento nem build estático.
- **Observação de inspeção:** `vercel` CLI não está instalada localmente (`vercel not found`) e não há pasta `.vercel/` no repositório. Configurações internas do painel da Vercel (como *Preview Deployments* habilitados para branches) devem ser conferidas pelo painel web.

## 4. Processo de Aprovação e Publicação

```text
[Alterações em develop] ──push──▶ [Preview Deployment na Vercel]
                                         │
                             Testes técnicos + avaliação do usuário
                                         │
                            Autorização explícita de publicação
                                         ▼
                        [Merge / PR para main] ──▶ [Produção Vercel]
```

### Checklist obrigatório antes de aprovar merge para `main`
- [ ] Preview URL carregando com `HTTP 200` e sem erros no console do navegador.
- [ ] Cabeçalhos HTTP definidos em `vercel.json` presentes na resposta do Preview.
- [ ] Responsividade validada (desktop, tablet `<= 960px`, mobile `<= 600px`).
- [ ] Formulário validado sem gerar lixo na base de produção.
- [ ] Documentação e `docs/CHANGELOG.md` atualizados.

## 5. Integração com Supabase

- **Projeto:** `oyfitnieqjgujjtnhckt.supabase.co` (`supabase` CLI não instalada localmente).
- **Uso atual:** o front-end estático envia requisições `POST` diretamente para `/rest/v1/diagnosticos` utilizando a chave pública `SUPABASE_ANON_KEY` (`sb_publishable_...`) definida em `index.html`.
- **Verificação somente leitura (2026-12-05):**
  - `HEAD /rest/v1/diagnosticos?select=id` com `Prefer: count=exact` retornou `HTTP/2 200` e `content-range: */0`.
  - `GET /rest/v1/` retornou OpenAPI vazio (`paths: []`).
- **Ponto de atenção operacional:** como `develop` e `main` apontam atualmente para o mesmo endpoint do Supabase, qualquer envio real em um Preview Deployment gravará na mesma tabela `diagnosticos` da produção até que exista separação de ambiente/projeto de homologação.

## 6. Procedimentos de Segurança e Variáveis de Ambiente

- **Não exposição de segredos:**
  - Nunca gravar chaves secretas (`service_role`, tokens de API do GitHub/Vercel, senhas ou arquivos `.env`) no repositório ou na documentação.
  - O arquivo `.gitignore` bloqueia `.env`, `.env.*` (exceto `.env.example`) e `.vercel`.
- **Estado atual de variáveis de ambiente:**
  - Por ser um site estático puro sem etapa de build, não há injeção de `process.env` no código atual; `SUPABASE_URL` e a chave pública `SUPABASE_ANON_KEY` estão declaradas diretamente em `index.html`.
  - Caso no futuro sejam adotadas Serverless/Edge Functions na Vercel (por exemplo, para proxy do formulário ou proteção anti-bot com Turnstile), quaisquer chaves privadas deverão ser cadastradas exclusivamente em **Vercel Project Settings → Environment Variables**, separadas entre os escopos **Preview** e **Production**.
- **Requisitos de segurança no Supabase:**
  - Manter **RLS (Row Level Security)** habilitado em `diagnosticos` permitindo à role `anon` **apenas `INSERT`** (bloqueando `SELECT`, `UPDATE` e `DELETE`).
  - Nunca modificar RLS ou estrutura da tabela sem autorização explícita.

## 7. Pendências para Ativar e Validar o Preview da `develop`

1. **Liberar permissão de escrita no GitHub:** pela conta proprietária `truegroowth-beep` (referência `truegroowth@gmail.com`), adicionar `yurigonzagaweb-prog` como colaborador em *Settings → Collaborators* (ou autenticar o ambiente local com credencial autorizada).
2. **Ativar proteção da branch `main`:** em *Settings → Branches* (ou *Rulesets*), exigir Pull Request antes do merge e bloquear force-push/exclusão.
3. **Conferir Vercel (*Settings → Git*):** confirmar `Production Branch = main` e *Preview Deployments* habilitados para branches.
4. **Enviar `develop` e validar o Preview:** executar `git push -u origin develop`, aguardar o deployment da Vercel e testar HTTP status, cabeçalhos e formulário.
5. **Auditar Supabase Dashboard:** confirmar política `INSERT`-only para `anon` e verificar se `funcionarios`, `comercial` e `dor` permitem `NULL` após o commit `f75ea4c`.
