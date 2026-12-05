# Visão do Projeto — True Growth

## Objetivo do Site

Landing page institucional e comercial da **True Growth**, voltada para apresentar seu posicionamento em **Crescimento Empresarial** e suas duas frentes independentes de atuação — **Aquisição de Clientes** e **PRV™ (Previsibilidade, Receita e Validação)** — convertendo visitantes em contatos comerciais através de um formulário único integrado ao Supabase e ao WhatsApp.

## Identidade e Posicionamento da True Growth

- **Marca:** **TRUE GROWTH — Crescimento Empresarial — Transforme crescimento em processo.**
- **Posicionamento estratégico:** atuação com estratégia e execução orientada a crescimento empresarial e visão de negócio — **sem** se posicionar como agência tradicional de marketing, publicidade, tráfego pago, social media ou branding.
- **Independência das soluções:** Aquisição de Clientes e PRV™ são frentes independentes; uma empresa pode contratar apenas Aquisição, apenas PRV™ ou combinar as duas soluções conforme seu momento e necessidade.
- **Regras de credibilidade e copy:**
  - Não exige faturamento mínimo (o formulário atende empresas de qualquer porte, segmento ou faturamento).
  - Não exibe preços fixos nem escopos engessados.
  - Não utiliza promessas de faturamento, garantias de resultado, estatísticas sem fonte ou depoimentos fictícios.

## Público-Alvo

- Empresas que desejam estruturar sua aquisição de novas oportunidades comerciais e/ou organizar sua operação de vendas para crescer com mais direção, eficiência e previsibilidade, independentemente de porte, segmento ou faixa de faturamento.

## Estrutura e Funcionalidades Existentes (`index.html`)

1. **Navegação fixa (`.nav`):** logotipo (`logo.png`), posicionamento da marca, links âncora (`#solucoes`, `#aquisicao`, `#prv`, `#como-trabalhamos`), CTA (`#formulario`) e menu responsivo (`#nav-toggle` / `#nav-mobile`) para telas `<= 960px`.
2. **Seção 1 — Hero (`#inicio`):** proposta de valor central, botão principal **"Conheça nossas soluções"** (`#solucoes`) e elemento visual 3D (`icone3d.png` + SVG orbital animado).
3. **Faixa de posicionamento (`.ticker-band`):** reforço visual contínuo das duas frentes e do lema da marca.
4. **Seção 2 — Apresentação das Soluções (`#solucoes`):** seção em fundo claro para contraste, destacando a independência entre:
   - **Solução 01 — Aquisição de Clientes:** atração de novas oportunidades com estratégia multicanal, botão **"Conhecer Aquisição"** (`#aquisicao`) e opção de pré-seleção no formulário.
   - **Solução 02 — PRV™:** estruturação comercial (**Previsibilidade, Receita e Validação**), botão **"Conhecer o PRV™"** (`#prv`) e opção de pré-seleção no formulário.
5. **Seção 3 — Aquisição de Clientes (`#aquisicao`):** apresentação das 4 frentes (Tráfego pago e gestão de campanhas em Meta Ads, Google Ads, YouTube Ads, TikTok Ads e outras plataformas conforme estratégia; Conteúdo estratégico; Desenvolvimento de criativos; Gestão e otimização), das 3 opções comerciais sem preços (**Conteúdo Estratégico**, **Performance**, **Aquisição Integrada**) e CTA **"Solicitar uma proposta"**.
6. **Seção 4 — PRV™ (`#prv`):** apresentação detalhada de **PRV™ — Previsibilidade, Receita e Validação**, listagem dos 9 possíveis componentes conforme diagnóstico (diagnóstico comercial, processo de vendas, funil, CRM, metas e indicadores, scripts e follow-up, rotinas, acompanhamento e gargalos), bloco **Resultado esperado** e CTA **"Quero estruturar minha operação comercial"**.
7. **Seção 5 — Como Trabalhamos (`#como-trabalhamos`):** seção em fundo claro com 4 etapas (**Diagnóstico**, **Estratégia**, **Implementação**, **Acompanhamento**) e esclarecimento de que o processo varia conforme a solução contratada.
8. **Seção 6 — Formulário Único de Contato (`#formulario`):** formulário universal para qualquer empresa.
9. **Seção 7 — Chamada Final (`#contato`):** CTA **"Fale com a True Growth"** direcionando para `#formulario`.
10. **Rodapé (`.footer`):** identidade da marca e links de navegação interna.

## Formulário Único e Fluxo de Captação

### Campos obrigatórios (`#lead-form`)
1. **Nome** (`nome`)
2. **Nome da empresa** (`empresa`)
3. **WhatsApp** (`whatsapp`) — máscara automática e validação de formato brasileiro com DDD (10 ou 11 dígitos).
4. **Segmento da empresa** (`nicho`)
5. **Como podemos ajudar?** (`servico`) — opções:
   - `Tráfego pago`
   - `Conteúdo estratégico`
   - `Desenvolvimento de criativos`
   - `Aquisição integrada`
   - `Estruturação comercial (PRV™)`
   - `Ainda não sei. Preciso de orientação.`

### Comportamento e fluxo após envio
- Botões com `data-preselect` nas seções `#solucoes`, `#aquisicao` e `#prv` rolam para `#formulario` e pré-selecionam a opção correspondente no campo **Como podemos ajudar?**, mantendo livre alteração pelo visitante.
- Ao enviar, o front-end valida todos os campos obrigatórios e o WhatsApp e realiza `POST /rest/v1/diagnosticos` no Supabase.
- **Somente após confirmação HTTP de sucesso do Supabase**, exibe `#form-success` e abre o WhatsApp (`https://wa.me/5574988010822?text=...`) com mensagem contextualizada contendo os dados preenchidos e a solução selecionada.
- Se o envio ao Supabase falhar, **não** abre o WhatsApp; exibe mensagem de erro clara em `#form-error` e permite nova tentativa.

### Pendência de Banco de Dados (Supabase)
- A tabela `diagnosticos` no Supabase ainda precisa receber as colunas `empresa` (`text`) e `servico` (`text`) para persistir os novos campos sem erro HTTP 400 (ver [`docs/ARCHITECTURE.md`](ARCHITECTURE.md) e [`docs/DEPLOYMENT.md`](DEPLOYMENT.md)).
