# Visão do Projeto — True Growth PRV™

## Objetivo do Site

Landing page de conversão da **True Growth** com foco em captar leads qualificados para diagnóstico comercial gratuito do método **PRV™ (Previsibilidade, Receita e Validação)**, direcionando potenciais clientes para preenchimento do formulário de diagnóstico ou contato direto via WhatsApp.

## Identidade e Posicionamento da True Growth

- **Posicionamento:** consultoria/implementação comercial prática ("não mandamos um PDF e sumimos"), com foco em previsibilidade de vendas baseada em método e dados — em oposição ao improviso e "achismo".
- **Metodologia central — PRV™ (Previsibilidade, Receita e Validação):**
  - **Previsibilidade:** estruturação de CRM, funil, scripts e rotina padronizados para eliminar o improviso na operação comercial.
  - **Receita:** pipeline ativo, follow-up disciplinado e conversão consistente orientada a crescimento de faturamento.
  - **Validação:** métricas semanais medidas, registradas e ajustadas com base em dados reais de execução.
  - *(A landing page atual também destaca o pilar complementar de **Cultura Forte** para alinhamento e treinamento contínuo da equipe.)*
- **Identidade visual e tom de voz:**
  - Comunicação direta, objetiva e orientada a ROI e controle operacional.
  - Tema escuro de alto contraste com destaque neon verde (`--bg-base: #020c07`, `--verde: #2dffaa`), tipografia display `Bebas Neue` e corpo `DM Sans`.

## Público-Alvo

- Empresas **B2B e B2C** com operação comercial ativa e faturamento mensal de **R$ 100 mil/mês ou mais (`100k+/mês`)**.
- Operações que já geram leads, mas perdem receita por falta de processo, follow-up, CRM estruturado ou previsibilidade de metas (posicionamento apoiado pelo indicador de `+120` operações escaladas).

## Funcionalidades Existentes (`index.html`)

A página única é organizada em 13 blocos funcionais:

1. **Barra de navegação fixa (`.nav`):** logotipo (`logo.png`), links âncora (`#servicos`, `#processo`, `#resultados`) e botão CTA (`#contato`). *(Obs.: em telas `<= 960px`, os links ficam ocultos pelo CSS atual).*
2. **Hero (`.hero`):** badge de qualificação (`100k+/mês`), proposta de valor do PRV™, CTA para WhatsApp, estatísticas (`+120` e `100k+`) e composição visual com `icone3d.png` e SVG animado com partículas orbitais.
3. **Faixa animada (`.ticker-band`):** letreiro contínuo com reforço de posicionamento e pausa no hover.
4. **Formulário de Diagnóstico (`#diagnostico`):** captação estruturada integrada ao Supabase (detalhada abaixo).
5. **Seção Problema (`.problema`):** 4 cards destacando perdas por improviso e ausência de follow-up.
6. **Seção PRV™ (`.secao-3d`):** apresentação da metodologia com 4 cards visuais e CTA para WhatsApp *(observação: na versão atual do `index.html`, o texto publicado ainda exibe "Processo, Resultado e Vendas" + "Cultura Forte"; o alinhamento do copy para **Previsibilidade, Receita e Validação** está pendente de autorização para edição do HTML)*.
7. **Solução / Serviços (`#servicos`):** 4 frentes de atuação (Diagnóstico Cirúrgico, Estruturação de Funil e Processos, Implementação com seu Time, Controle e Otimização Contínua).
8. **Etapas do Método (`#processo`):** linha do tempo em 4 passos (Diagnóstico → Estruturação → Implementação → Otimização).
9. **Resultados (`#resultados`):** grade com 4 métricas de prova social (`+340%`, `+68%`, `3x`, `-40%`).
10. **Depoimentos (`.depoimentos`):** 3 cards de clientes com cargo e relato.
11. **FAQ (`.faq-section`):** acordeão interativo com 5 perguntas e respostas sobre elegibilidade, prática, equipe, prazo e acompanhamento.
12. **CTA Final (`#contato`):** chamada final de conversão para atendimento imediato via WhatsApp.
13. **Rodapé (`.footer`):** logotipo, aviso de direitos autorais (`© 2026 True Growth`) e links legais (*Política de Privacidade* e *Termos de Uso*, atualmente com `href="#"`).

**Interações adicionais:** animações de entrada no scroll (`IntersectionObserver` em `script.js`) e destaque de seção ativa no menu durante a rolagem.

## Formulário e Fluxo de Captação

### Canais de captação
- **Canal 1 — Formulário (`#diagnostico`):** envia o lead diretamente para a tabela `diagnosticos` no Supabase (`POST /rest/v1/diagnosticos`).
- **Canal 2 — WhatsApp direto:** 3 botões CTA (`Hero`, `O que é PRV™` e `CTA Final`) direcionam para `https://wa.me/5574988010822`.

### Campos e fluxo do formulário
1. O visitante preenche:
   - `nome` (`#nome`): nome completo *(validado como obrigatório no JS)*.
   - `nicho` (`#nicho`): segmento da empresa *(enviado como string; opcional na validação atual)*.
   - `whatsapp` (`#whatsapp`): telefone de contato *(validado apenas como não vazio, sem máscara ou validação de DDD/dígitos)*.
   - `faturamento` (`.select-bar` + `input[name="faturamento"]`): seleção única entre `50 mil a 100 mil`, `100 mil a 500 mil`, `500 mil a 1 milhão` e `1 milhão+` *(enviado como `null` caso não selecionado)*.
2. Ao clicar em `#btn-submit`, o script entra em estado de carregamento (`.loading`, botão desabilitado) e envia o payload JSON `{ nome, nicho, whatsapp, faturamento }` ao Supabase.
3. Em caso de sucesso, oculta `#form-fields` e exibe `#form-success` informando retorno em até 24h pelo WhatsApp; em caso de falha, exibe `#form-error` sugerindo contato pelo WhatsApp.

*(Nota histórica: até o commit `f75ea4c`, o formulário também coletava `funcionarios`, `comercial` e `dor`, que foram removidos da interface e do payload JS.)*

## Pendências de Produto e Conformidade

- Criar páginas reais de **Política de Privacidade** e **Termos de Uso** e incluir aviso de consentimento LGPD no formulário.
- Ajustar o botão *"Diagnóstico gratuito"* da navbar de `#contato` para `#diagnostico`.
- Tornar o formulário um `<form>` semântico, com validação de telefone/WhatsApp, obrigatoriedade clara de `nicho`/`faturamento` e proteção anti-spam.
- Alinhar o copy do `index.html` (`<title>`, `.ticker-band` e seção `.secao-3d`) ao significado oficial do método **PRV™ (Previsibilidade, Receita e Validação)** quando edições no HTML forem autorizadas.
