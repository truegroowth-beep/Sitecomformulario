# Fluxo de Deploy, Preview e Ambientes

## Estado Atual das Integrações (Verificado em 2026-12-05)

### 1. GitHub
- **Repositório:** `https://github.com/truegroowth-beep/Sitecomformulario` (`PUBLIC`)
- **Branch de produção (`defaultBranchRef`):** `main` no commit `f75ea4c` (`Update index.html`, 2026-04-17).
- **Branch de desenvolvimento:** `develop` criada localmente a partir de `main` (`f75ea4c`), preservando `main` integralmente.
- **Pull Requests:** nenhum PR existente no histórico (`[]`).
- **Proteção de branch (`main`):** consulta via API retornou `404` (não configurada ou inacessível ao perfil atual).
- **Permissão local verificada:** o usuário autenticado no `gh` CLI (`yurigonzagaweb-prog`) possui apenas `viewerPermission: READ` no repositório `truegroowth-beep/Sitecomformulario`. Um `git push --dry-run` para `develop` falhou com `HTTP 403 (Permission denied)`.

### 2. Vercel
- **Integração ativa no GitHub:** confirmada pela presença de deployments criados por `vercel[bot]` para todos os 5 commits da `main`.
- **URL de produção (`homepageUrl`):** `https://sitecomformulario-gold.vercel.app` (retornando `HTTP/2 200`, `server: Vercel`, `content-length: 40710`, compatível com `index.html` de `main`).
- **Último deployment de produção:** ID `4396069701` (commit `f75ea4c`, `state: success`, `environment: Production`, `environment_url: https://sitecomformulario-8e5efpxj4-truegroowth-beeps-projects.vercel.app`).
- **CLI local:** `vercel` não está instalada na máquina (`vercel not found`), e não há diretório `.vercel/` no workspace. Configurações internas do painel da Vercel (como *Preview Deployments* habilitados para branches e variáveis de ambiente) não puderam ser lidas diretamente via API sem acesso à conta `truegroowth-beeps-projects`.

### 3. Supabase
- **Projeto:** `oyfitnieqjgujjtnhckt.supabase.co` (configurado no client-side em `index.html`).
- **CLI local:** `supabase` não está instalada (`supabase not found`).
- **Estado observado:** endpoint REST acessível com a chave pública, retornando `content-range: */0` em leitura `HEAD` e OpenAPI vazio (`paths: []`). Políticas RLS exatas e restrições `NOT NULL` precisam ser conferidas no painel do Supabase.

---

## Fluxo Obrigatório de Preview e Aprovação

1. **Preservação da Produção (`main`):**
   - Nunca fazer commits ou `git push` diretamente em `main`.
   - Só realizar merge em `main` após validação da URL de Preview e **autorização explícita** do responsável.
2. **Desenvolvimento (`develop` e branches `feat/*`):**
   - Toda alteração de código, configuração ou conteúdo é feita em `develop` (ou sub-branch).
   - Ao enviar `develop` para o GitHub, a integração da Vercel gera automaticamente um **Preview Deployment** com URL dedicada sem alterar `https://sitecomformulario-gold.vercel.app`.
3. **Checklist antes de aprovar merge para `main`:**
   - [ ] URL de Preview da Vercel carrega sem erros no console e com `HTTP 200`.
   - [ ] Cabeçalhos de `vercel.json` ativos na resposta HTTP do Preview.
   - [ ] Responsividade validada (desktop, tablet `<= 960px`, mobile `<= 600px`).
   - [ ] Fluxo do formulário validado sem impactar leads reais de produção (ou com limpeza controlada do teste).
   - [ ] `docs/CHANGELOG.md` atualizado.

---

## Pendências para Ativar o Preview Deployment de `develop`

Como o ambiente local possui apenas permissão `READ` no repositório `truegroowth-beep/Sitecomformulario`, o push de `develop` e a validação do Preview na Vercel ficaram pendentes das seguintes ações do proprietário:

1. **Liberar permissão de escrita no GitHub:**
   - No repositório `truegroowth-beep/Sitecomformulario`, adicionar `yurigonzagaweb-prog` como colaborador com permissão **Write** (ou autenticar o Git/GitHub CLI local na conta `truegroowth-beep`).
2. **Proteger a branch `main` no GitHub:**
   - Em *Settings → Branches → Branch protection rules*, proteger `main` exigindo Pull Request antes do merge.
3. **Conferir na Vercel (*Settings → Git*):**
   - Garantir que **Production Branch** está definida como `main` e **Preview Deployments** estão habilitados para todas as branches (incluindo `develop`).
4. **Enviar `develop` após liberar acesso:**
   ```bash
   git push -u origin develop
   ```
   Em seguida, verificar na aba *Deployments* do GitHub / Vercel a URL gerada para o Preview da `develop`.
5. **Auditar Supabase Dashboard:**
   - Confirmar que a tabela `diagnosticos` possui RLS ativa com política exclusiva de `INSERT` para `anon` e verificar se `funcionarios`, `comercial` e `dor` permitem `NULL`.
