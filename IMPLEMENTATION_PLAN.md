# Plano de Implementação — SITE-010 Produto SaaS

## Controle do plano

- Tipo: projeto novo, preset white-label estático.
- Complexidade: simples.
- Estado geral: planejamento pronto para execução.
- Base reutilizável: jornada de conversão do SITE-003, com linguagem de produto.
- Resultado: demonstração publicável na Vercel, sem produto, login ou backend.

## Objetivo e uso comercial

Criar uma landing de marketing para sistemas, aplicativos e produtos SaaS, capaz de explicar problema, solução e recursos e conduzir a demonstração, lista de espera ou trial externo. A página não deve fingir que o software, clientes ou planos existem quando ainda são conceituais.

Clientes ideais:

- startups, micro-SaaS e software houses com produto validável;
- aplicativos B2B/B2C com screenshots ou protótipo e CTA definido;
- lançamentos de lista de espera, beta, demonstração comercial ou trial externo.

Sinais em anúncios:

- “landing para SaaS/app”, “página de lançamento”, “captar beta users”;
- pedido de recursos, mockups, integrações, pricing, FAQ e CTA;
- empresa já possui produto/protótipo e precisa apresentar valor;
- tráfego pago ou apresentação a investidores/clientes.

Não é apropriada quando o escopo real inclui construir dashboard, login, pagamentos, onboarding do produto ou o próprio MVP funcional.

## Resultado de demonstração

Uma ferramenta fictícia explicitamente identificada como conceito/demonstração. Os mockups ilustram uma interface conceitual e o CTA abre formulário externo de interesse, sem prometer acesso imediato. Não são usados logos de clientes, métricas, avaliações, integrações, preços ou selos sem base real.

## Funcionamento atual e esperado

Fluxo atual:

- SITE-003 tem estrutura genérica de oferta, mas não apresenta produto, mockups, recursos e integrações como sistema coerente;
- não há produto ou trial dentro do template.

Fluxo desejado:

1. visitante entende público, problema e principal resultado;
2. vê o produto em mockups claramente identificados;
3. explora recursos, fluxo e integrações reais ou planejadas rotuladas;
4. consulta planos somente quando fornecidos e aprovados;
5. solicita demo, entra na lista ou abre trial externo;
6. conversão e produto continuam fora da landing.

## Decisões técnicas

- Astro + TypeScript + Tailwind, site estático e Vercel.
- Conteúdo, recursos, mockups, integrações, planos e CTAs centralizados.
- Formulário de demo/lista externo; trial aponta a URL real do produto.
- Sem Supabase, autenticação, billing, API ou painel nesta landing.
- Pricing é módulo opcional: ocultar quando não houver preço aprovado; nunca preencher valores “de mercado”.
- Prova social é opcional e só aparece com autorização e evidência.

## Seções e ordem exata

1. aviso de beta/conceito quando aplicável;
2. cabeçalho com marca, navegação e CTA;
3. hero com categoria, promessa, CTA e mockup principal;
4. problema e impacto no fluxo do usuário;
5. visão geral da solução em três passos;
6. recursos principais com capturas reais/conceituais rotuladas;
7. fluxo do produto ou demonstração visual;
8. integrações disponíveis e planejadas claramente diferenciadas;
9. segurança, privacidade ou operação somente com fatos verificados;
10. prova social/cases reais, ou bloco omitido;
11. planos e condições reais, ou CTA “Falar com vendas” sem preços;
12. FAQ;
13. CTA para demo, lista de espera ou trial externo;
14. rodapé com contato, políticas e status do produto.

## Direção visual distinta

- Layout: grid tecnológico, mockups em camadas, faixas de recursos e diagramas simples do fluxo.
- Paleta demo: grafite #111827, índigo #5B5FEF, ciano #23C9D4, gelo #F4F7FB.
- Tipografia: Sora para títulos e Inter para corpo/interface.
- Imagens: capturas reais ou mockups próprios; legenda “conceito” quando não representar software operacional.
- Componentes marcantes: janela de produto, tabs de recurso, grade de integrações e seletor mensal/anual apenas se os dois preços existirem.
- Movimento: transições de tabs e brilho discreto; sem vídeo pesado ou autoplay.

## Materiais necessários do cliente

- marca, categoria, público, problema, promessa e CTA principal;
- status do produto: conceito, beta, disponível ou sob convite;
- screenshots/mockups e autorização de uso;
- recursos disponíveis, planejados e limitações;
- integrações realmente existentes e uso autorizado de logos;
- políticas, segurança e privacidade verificáveis;
- preços/condições aprovados ou decisão explícita de omitir;
- clientes, depoimentos e números somente com evidência e autorização;
- URL de trial/app ou destino externo do formulário, analytics e domínio.

## Escopo

Incluído:

- landing, obrigado opcional, privacidade/termos, 404, sitemap e robots;
- mockups, recursos, integrações, pricing opcional e CTA externo;
- modo demo/produção, SEO, tracking opcional, preview, Vercel e handoff.

Fora do escopo:

- produto funcional, login, dashboard, onboarding, billing e suporte;
- geração automática de screenshots, vídeo de produto ou copy estratégica extensa;
- integrações reais, documentação técnica e área de status.

## Configuração white-label

Centralizar:

- modo/status do produto, URL, marca, tema, logos e contatos;
- público, problema, promessa, fluxo, recursos e mockups;
- integrações com estado disponível/planejada e prova associada;
- segurança/privacidade verificável, clientes/provas opcionais;
- planos, periodicidade, condições, CTA, formulário, trial e analytics.

Campos de prova, pricing e integração exigem flag explícita e conteúdo aprovado. Estado “planejada” deve aparecer visualmente diferente de “disponível”. Em demo, noindex e aviso de conceito são obrigatórios.

## SEO, acessibilidade e desempenho

- Metadata, canonical, Open Graph, sitemap e robots coerentes com nome/status do produto.
- Não usar review/rating schema, clientes ou números que não existam.
- Tabs, toggles e accordions operam por teclado, anunciam estado e mantêm foco visível.
- Contraste AA, heading order, skip link, labels e mensagens acessíveis.
- Mockups responsivos, com dimensões e texto alternativo; imagens fora da dobra lazy-loaded.
- Referência: LCP até 2,5 s, INP até 200 ms e CLS até 0,1.
- Scripts de analytics opcionais; eventos não carregam e-mail ou campos do formulário.
- Endpoint externo não recebe segredos no browser e informa finalidade/privacidade.

## Etapas executáveis

### ETAPA-001 — Definir produto demo e matriz de veracidade

Estado: [>] Liberada

Objetivo:
- Modelar conteúdo e classificar cada recurso, integração, prova e condição como real, planejado, conceitual ou omitido.

Situação atual:
- Há apenas o arquétipo de SaaS no catálogo.

Situação esperada:
- Demonstração autossuficiente sem clientes, preços ou capacidades inventadas.

Áreas envolvidas:
- Posicionamento, recursos, mockups, integrações, segurança, planos, CTA e SEO.

Comportamentos e critérios de aceite:
- Toda afirmação material possui status e fonte/decisão.
- Pricing e prova social ficam desabilitados no demo sem material real.
- CTA não promete acesso inexistente.

Dependências:
- Nenhuma.

Restrições:
- Não atribuir funcionalidades ao template de marketing.

Fora do escopo:
- Implementar o produto.

Validação mínima:
- Revisar cada afirmação contra a matriz de veracidade.

### ETAPA-002 — Montar base estática e configuração white-label

Estado: [ ] Planejada

Objetivo:
- Criar shell Astro, tema, modelos tipados, rotas e modos demo/produção.

Situação atual:
- Conteúdo existe somente no plano.

Situação esperada:
- Landing base compila em dist e responde integralmente à configuração.

Áreas envolvidas:
- Layout, páginas, estilos, configuração, assets e componentes base.

Comportamentos e critérios de aceite:
- Alterar produto, tema, status e CTA não exige editar componentes.
- Módulos opcionais somem sem lacunas.
- Demo exibe aviso e noindex.

Dependências:
- ETAPA-001.

Restrições:
- Sem backend, Supabase ou adapter server-side.

Fora do escopo:
- Tabs e formulários definitivos.

Validação mínima:
- Verificar tipos, build e preview com pricing/prova ligados e desligados.

### ETAPA-003 — Implementar narrativa e apresentação do produto

Estado: [ ] Planejada

Objetivo:
- Construir as 14 seções, mockups, tabs e estados responsivos.

Situação atual:
- Há apenas base e conteúdo configurável.

Situação esperada:
- Visitante entende problema, solução, fluxo, recursos e próximo passo.

Áreas envolvidas:
- Hero, problema, solução, recursos, fluxo, integrações, segurança, prova, pricing, FAQ e CTAs.

Comportamentos e critérios de aceite:
- Conteúdo planejado/conceitual é rotulado.
- Tabs/toggles funcionam por teclado e sem JavaScript excessivo.
- Ausência de pricing/prova não enfraquece a hierarquia.

Dependências:
- ETAPA-002.

Restrições:
- Não imitar interface de terceiros nem usar logos sem autorização.

Fora do escopo:
- Demo interativa do produto real.

Validação mínima:
- Percorrer a jornada em 360 px, tablet, desktop, teclado e movimento reduzido.

### ETAPA-004 — Integrar CTA externo, SEO e tracking

Estado: [ ] Planejada

Objetivo:
- Conectar formulário/trial, metadata, mensuração e privacidade.

Situação atual:
- CTAs ainda não têm destino validado.

Situação esperada:
- Demo/lista/trial externo abre corretamente e fornece feedback/fallback.

Áreas envolvidas:
- URLs, formulário, obrigado, UTMs, analytics, SEO, sitemap, robots e políticas.

Comportamentos e critérios de aceite:
- Cada CTA reflete o status real do produto.
- Analytics mede eventos sem dados pessoais.
- Nenhum segredo aparece no navegador; falha externa oferece contato alternativo.

Dependências:
- ETAPA-003.

Restrições:
- Não afirmar ativação de conta sem retorno real do produto.

Fora do escopo:
- Provisionamento de trial ou CRM.

Validação mínima:
- Testar links, envio externo autorizado, metadata e eventos opcionais.

### ETAPA-005 — Personalizar e aprovar em preview

Estado: [ ] Planejada

Objetivo:
- Aplicar produto real e obter aprovação de marketing/produto.

Situação atual:
- Template está em modo conceito.

Situação esperada:
- Preview sem afirmações, clientes ou preços não comprovados.

Áreas envolvidas:
- Marca, screenshots, copy, recursos, integrações, prova, pricing, CTA e políticas.

Comportamentos e critérios de aceite:
- Responsável confirma status de cada afirmação e autorização de logos/provas.
- Trial/formulário e telas principais são testados.
- Nenhum conteúdo demo fica na versão real.

Dependências:
- ETAPA-004 e materiais aprovados.

Restrições:
- Preview não autoriza produção.

Fora do escopo:
- Validar tecnicamente o produto subjacente além das evidências fornecidas.

Validação mínima:
- Aceite humano registrado, com matriz de veracidade anexada ao handoff.

### ETAPA-006 — Publicar na Vercel e realizar handoff

Estado: [ ] Planejada

Objetivo:
- Publicar a landing aprovada e documentar atualização de produto e campanhas.

Situação atual:
- Preview aprovado sem produção.

Situação esperada:
- Site ativo, CTA correto e responsabilidades claras.

Áreas envolvidas:
- Repositório, Vercel, domínio, analytics e documentação.

Comportamentos e critérios de aceite:
- npm run build gera dist; HTTPS, canonical, sitemap, robots e CTAs funcionam.
- Handoff explica como atualizar status, recursos, pricing e screenshots via preview.
- Propriedade de domínio, Vercel, formulário e analytics está registrada.

Dependências:
- ETAPA-005 e autorização explícita.

Restrições:
- Deploy e DNS por pessoa autorizada.

Fora do escopo:
- Manutenção do SaaS ou campanhas contínuas.

Validação mínima:
- Smoke test de produção e conversão de teste identificada.

## Checklist de personalização e handoff

- [ ] Confirmar marca, status, público, problema, promessa e CTA.
- [ ] Classificar recursos, integrações, mockups e alegações.
- [ ] Só habilitar clientes, métricas e pricing com evidência/autorização.
- [ ] Configurar formulário/trial, políticas e analytics opcionais.
- [ ] Revisar SEO, acessibilidade, responsividade e desempenho.
- [ ] Gerar preview, aprovar a matriz de veracidade e remover noindex apenas da versão real.
- [ ] Publicar na Vercel e entregar guia de atualização do produto.

## Referências oficiais

- [Astro — documentação](https://docs.astro.build/)
- [Astro — deploy estático](https://docs.astro.build/en/guides/deploy/)
- [Vercel — Astro](https://vercel.com/docs/frameworks/frontend/astro)
- [Web Vitals](https://web.dev/articles/vitals/)
- [WCAG 2.2 Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/)

