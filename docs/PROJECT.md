# Visão do Projeto — True Growth PRV™️

## Objetivo

Captar leads qualificados de empresas com faturamento mensal a partir de **R$ 100 mil/mês** interessadas na implementação do método **PRV™️ (Processo, Resultado e Vendas)** da True Growth, oferecendo um diagnóstico gratuito via formulário ou contato direto via WhatsApp.

## Público-Alvo

- Operações comerciais B2B e B2C com faturamento mensal de `100k+/mês`.
- Empresas que precisam estruturar CRM, funil, scripts, follow-up e rotina de métricas.

## Estrutura da Landing Page (`index.html`)

1. **Navegação (`.nav`):** logotipo, links âncora (`#servicos`, `#processo`, `#resultados`) e botão CTA (`#contato`).
2. **Hero (`.hero`):** proposta de valor do método PRV™️, CTA para WhatsApp, indicadores (`+120` operações escaladas, `100k+` faturamento mínimo) e ícone 3D animado (`icone3d.png` + SVG orbital).
3. **Faixa animada (`.ticker-band`):** destaques contínuos da metodologia.
4. **Formulário de Diagnóstico (`#diagnostico`):** captação de leads integrada ao Supabase.
5. **Problema (`.problema`):** 4 dores comerciais principais.
6. **O que é PRV™️ (`.secao-3d`):** os 4 pilares (Processo, Resultado, Vendas, Cultura Forte).
7. **Solução / Serviços (`#servicos`):** 4 frentes de entrega (Diagnóstico Cirúrgico, Estruturação de Funil e Processos, Implementação com seu Time, Controle e Otimização Contínua).
8. **Como fazemos (`#processo`):** 4 etapas do diagnóstico à otimização.
9. **Resultados (`#resultados`):** métricas de impacto (`+340%`, `+68%`, `3x`, `-40%`).
10. **Depoimentos (`.depoimentos`):** 3 relatos de clientes.
11. **FAQ (`.faq-section`):** 5 perguntas e respostas em acordeão.
12. **CTA Final (`#contato`):** chamada final para atendimento via WhatsApp.
13. **Rodapé (`.footer`):** copyright 2026 e links legais (*Política de Privacidade* e *Termos de Uso* atualmente em `#`).

## Regras do Formulário de Diagnóstico

### Campos atuais (após commit `f75ea4c`)
- `nome` (`#nome`): texto livre — obrigatório na validação client-side atual.
- `nicho` (`#nicho`): texto livre — opcional na validação atual.
- `whatsapp` (`#whatsapp`): texto/`tel` — obrigatório na validação atual (sem máscara ou validação de dígitos).
- `faturamento` (`input[name="faturamento"]` via `.select-bar`): seleção única entre:
  - `50 mil a 100 mil`
  - `100 mil a 500 mil`
  - `500 mil a 1 milhão`
  - `1 milhão+`

*(Nota histórica: no commit `f75ea4c` foram removidos os campos `funcionarios`, `comercial` e `dor` do formulário e do payload enviado ao Supabase.)*

## Pendências de Produto e Conformidade

- Criar páginas reais de **Política de Privacidade** e **Termos de Uso** (substituindo `href="#"` no rodapé) e incluir aviso de consentimento LGPD próximo ao envio do formulário.
- Corrigir o destino do botão *"Diagnóstico gratuito"* na navbar (atualmente aponta para `#contato` em vez de `#diagnostico`).
- Validar obrigatoriedade de `nicho`, `faturamento` e formato mínimo de telefone no WhatsApp.
