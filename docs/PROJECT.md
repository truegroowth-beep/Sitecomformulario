# Visão do Projeto — True Growth

## Posicionamento e Tese Central

- **Identidade:** **TRUE GROWTH — Crescimento Empresarial — Transforme crescimento em processo.**
- **Tese central:** *Ajudamos empresas a crescer por meio de duas alavancas: aquisição de oportunidades e estruturação comercial.*
- **Posicionamento estratégico:** atuação com visão de negócio, estratégia e execução sobre os obstáculos do crescimento empresarial — **sem** posicionar a empresa como agência tradicional (publicidade, tráfego pago, social media ou branding) nem como consultoria genérica.
- **Independência das soluções:** Aquisição de Clientes e PRV™ (Previsibilidade, Receita e Validação) são soluções independentes. O cliente pode contratar apenas uma delas ou ambas, conforme sua necessidade.
- **Credibilidade e copy:** sem exigência de faturamento mínimo, sem exibição de preços, sem escopos engessados, sem promessas de faturamento, garantias de resultados, estatísticas sem fonte ou depoimentos fictícios.

## Narrativa e Estrutura do Site (`index.html`)

A página segue uma narrativa progressiva do problema à solução e ao contato:

1. **Hero (`#inicio`):** apresenta o desafio central (*"Sua empresa pode crescer. Mas o que está impedindo esse crescimento?"*), posiciona estratégia + execução nas duas frentes e traz CTA principal **"Entenda como podemos ajudar"** (`#desafios`) e secundário **"Fale com a True Growth"** (`#formulario`).
2. **Faixa de posicionamento (`.ticker-band`):** reforço da marca e das duas frentes.
3. **O que impede uma empresa de crescer? (`#desafios`):** seção clara contrastante (*"Crescer exige mais do que vender."*) apresentando os 4 obstáculos:
   - `01. Falta de oportunidades`
   - `02. Dificuldade em transformar oportunidades em vendas`
   - `03. Desorganização comercial`
   - `04. Falta de previsibilidade`
4. **Como a True Growth atua (`#solucoes`):** apresenta as duas alavancas independentes visualmente diferenciadas:
   - **Solução 01 — Aquisição de Clientes:** planejamento de aquisição, gestão de tráfego pago, campanhas em Meta Ads, Google Ads, YouTube Ads e TikTok Ads (conforme estratégia e necessidade), conteúdo estratégico, criativos e análise/otimização.
   - **Solução 02 — PRV™ (Previsibilidade, Receita e Validação):** estruturação comercial envolvendo diagnóstico, processo de vendas, funil, CRM, metas e indicadores, scripts e follow-up, rotinas comerciais, acompanhamento de desempenho e identificação de gargalos.
5. **Aquisição em mais detalhes (`#aquisicao`):** seção em fundo branco (*"Não basta estar presente em todos os canais. É preciso estar nos canais certos."*) com 3 modalidades comerciais sem preços (**Conteúdo Estratégico**, **Performance**, **Aquisição Integrada**) e CTA **"Vamos entender o que sua empresa precisa?"**.
6. **PRV™ em mais detalhes (`#prv`):** aprofundamento em estruturação comercial, 8 principais componentes conforme diagnóstico, bloco **Resultado esperado** e CTA **"Quero estruturar minha operação comercial"**.
7. **Como Trabalhamos (`#como-trabalhamos`):** seção clara com 4 etapas (**Diagnóstico**, **Estratégia**, **Implementação**, **Acompanhamento**), reforçando que o processo varia conforme a solução contratada.
8. **Formulário Universal (`#formulario`):** *"O que sua empresa precisa melhorar neste momento?"* — entender o desafio antes de oferecer serviço.
9. **Chamada Final (`#contato`):** *"O próximo passo do crescimento da sua empresa começa com uma conversa."* com botão **"Vamos conversar"** (`#formulario`).

## Formulário Universal e Fluxo de Captação

### Campos obrigatórios (`#lead-form`)
1. **Nome** (`nome`)
2. **Nome da empresa** (`empresa`)
3. **WhatsApp** (`whatsapp`) — máscara automática e validação brasileira com DDD (10 ou 11 dígitos)
4. **Segmento da empresa** (`nicho`)
5. **O que sua empresa precisa melhorar neste momento?** (`necessidade`) — 6 opções:
   - `Atrair mais clientes`
   - `Melhorar os resultados das campanhas`
   - `Organizar o processo comercial`
   - `Melhorar a conversão de vendas`
   - `Ter mais controle e previsibilidade`
   - `Ainda não sei. Preciso entender o que está faltando.`

### Comportamento
- Botões de Aquisição (`data-preselect`) pré-selecionam *"Atrair mais clientes"* ou *"Melhorar os resultados das campanhas"*; botões de PRV™ pré-selecionam *"Organizar o processo comercial"*. O visitante pode alterar livremente a seleção.
- Ao enviar, os dados são validados e enviados ao Supabase (`POST /rest/v1/diagnosticos`).
- **Somente após confirmação HTTP de sucesso**, exibe a confirmação e abre o WhatsApp (`5574988010822`) com mensagem contendo Nome, Empresa, Segmento, WhatsApp e Necessidade selecionada.
- Se o envio falhar, exibe erro claro sem abrir o WhatsApp.
