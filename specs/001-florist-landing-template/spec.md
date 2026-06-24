# Especificação de Funcionalidade: Landing Page de Floricultura (Template Reutilizável)

**Feature Branch**: `001-florist-landing-template`

**Created**: 2026-06-22

**Status**: Draft

**Input**: User description: "Landing page de floricultura, reutilizável como template para qualquer loja (apresentar a vários clientes e trocar apenas as informações até um aprovar). Design limpo, profissional, dinâmico e rico em informações, temático de floricultura, sem excesso de emojis e sem aparência genérica de site gerado por IA. Integrar envio de e-mail e contato via WhatsApp, mostrar localização, exibir imagens do dono. Responsivo em todos os dispositivos."

## Visão Geral

Uma landing page de página única (single-page) para floricultura, concebida como **template reutilizável**: a estrutura visual e as seções permanecem fixas, enquanto todo o conteúdo de um negócio específico (nome, marca, cores, fotos, textos, produtos, contatos, localização, horários) vive em uma **única fonte de conteúdo editável**. Isso permite ao operador apresentar o mesmo layout a vários clientes potenciais e, a cada nova apresentação, substituir apenas as informações até que um cliente aprove — sem reescrever ou reestruturar o layout.

O site tem dois públicos:

- **Visitante final** (cliente da floricultura): explora a loja, encontra inspiração, descobre serviços/ocasiões, vê a localização e entra em contato rapidamente por WhatsApp ou e-mail.
- **Operador/comerciante** (quem apresenta o template aos clientes): troca o conteúdo de um negócio por outro de forma rápida e segura, sem mexer no layout.

## Clarifications

### Session 2026-06-22

- Q: Como o conteúdo de cada floricultura será editado e trocado no template? → A: Um único arquivo de configuração/conteúdo tipado dentro do projeto; o operador edita os dados e republica (sem CMS externo, sem painel para o cliente final).
- Q: O que "dinâmico e animado" deve incluir (dado que Remotion renderiza vídeo)? → A: Apenas animações de UI na própria página (transições, parallax, reveal-on-scroll, microinterações); sem vídeo renderizado/gerado programaticamente.
- Q: O formulário de contato deve tratar consentimento/privacidade conforme a LGPD? → A: Sim — aviso de privacidade com link e checkbox obrigatório de consentimento antes do envio.

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Visitante conhece a loja e entra em contato (Priority: P1)

Um visitante chega à landing page (por link, busca ou redes sociais), entende em segundos que é uma floricultura confiável, navega pelas seções (destaques de arranjos, serviços por ocasião, sobre o dono, depoimentos), e é conduzido a uma ação de contato. Ele inicia uma conversa no WhatsApp já com uma mensagem pré-preenchida, ou envia uma mensagem pelo formulário de contato que chega por e-mail à loja.

**Why this priority**: É o núcleo de valor da landing page — converter interesse em contato comercial. Sem isso, nada mais importa. Sozinha, esta história já entrega um MVP funcional e demonstrável.

**Independent Test**: Pode ser totalmente testada abrindo a página, percorrendo as seções e acionando "Falar no WhatsApp" (abre conversa com mensagem pré-preenchida) e enviando o formulário de contato (confirmação de envio + e-mail entregue à caixa configurada).

**Acceptance Scenarios**:

1. **Given** o visitante na página inicial em qualquer dispositivo, **When** ele clica em uma ação de contato por WhatsApp em qualquer seção, **Then** o WhatsApp abre uma conversa com o número da loja e uma mensagem inicial pré-preenchida.
2. **Given** o visitante na seção de contato, **When** ele preenche nome, forma de contato e mensagem, marca o consentimento de privacidade e envia, **Then** o sistema valida os campos, exibe confirmação de sucesso e a mensagem é entregue por e-mail à loja.
3. **Given** um campo obrigatório vazio ou inválido (ex.: e-mail malformado) ou o consentimento de privacidade não marcado, **When** o visitante tenta enviar, **Then** o sistema impede o envio e indica claramente o que corrigir.
4. **Given** o visitante rolando a página, **When** ele percorre as seções, **Then** existe sempre uma ação de contato visível ou a um clique de distância.

---

### User Story 2 — Operador reconfigura o template para outro cliente (Priority: P2)

O operador precisa apresentar o mesmo layout a um novo cliente. Ele substitui em uma única fonte de conteúdo: nome e marca da loja, paleta de cores/identidade, logotipo, foto e biografia do dono, lista de produtos/arranjos em destaque, serviços por ocasião, depoimentos, número de WhatsApp, e-mail de destino, endereço, horários e links de redes sociais. Ao recarregar, a landing page reflete inteiramente o novo negócio, sem qualquer alteração de layout ou de código de apresentação.

**Why this priority**: É o diferencial do produto (template reutilizável) e o que torna o esforço escalável entre múltiplos clientes. Depende da P1 existir, mas agrega o valor de reaproveitamento.

**Independent Test**: Pode ser testada preenchendo a fonte de conteúdo com os dados da "Floricultura A", verificando a página, depois trocando pelos dados da "Floricultura B" e confirmando que toda a página reflete B (textos, fotos, cores, contatos, localização) sem editar layout.

**Acceptance Scenarios**:

1. **Given** a fonte de conteúdo preenchida com os dados de um negócio, **When** o operador substitui todos os campos pelos dados de outro negócio, **Then** a landing page exibe integralmente o novo conteúdo sem mudanças de layout.
2. **Given** um campo opcional não preenchido (ex.: sem depoimentos ou sem segunda rede social), **When** a página é renderizada, **Then** a seção/elemento correspondente é omitido de forma elegante, sem espaços quebrados nem placeholders visíveis.
3. **Given** a identidade visual definida na fonte de conteúdo (cores e logotipo), **When** a página é renderizada, **Then** essa identidade é aplicada de forma consistente em todas as seções.

---

### User Story 3 — Visitante avalia confiança: dono, localização e portfólio (Priority: P3)

O visitante quer confiar na loja antes de comprar. Ele vê fotos e a história do dono (rosto humano por trás do negócio), explora um portfólio de arranjos com apresentação visual dinâmica e animada, lê depoimentos, descobre serviços por ocasião (casamentos, aniversários, condolências, eventos corporativos, assinaturas/entrega recorrente), e localiza a loja em um mapa com endereço, horários de funcionamento e botão de rotas.

**Why this priority**: Aprofunda a credibilidade e a riqueza de informação que conduzem à conversão, mas a página já é viável sem todos esses elementos. Reforça as P1 e P2.

**Independent Test**: Pode ser testada verificando a seção "Sobre o dono" (foto + biografia), a galeria/portfólio com transições animadas, a lista de serviços por ocasião, os depoimentos, e o bloco de localização (mapa, endereço, horários, botão de rotas que abre o app de mapas).

**Acceptance Scenarios**:

1. **Given** a seção "Sobre", **When** o visitante a visualiza, **Then** vê a(s) foto(s) e a história do dono e a proposta de valor da loja.
2. **Given** a seção de localização, **When** o visitante clica em "Como chegar", **Then** o aplicativo de mapas do dispositivo abre com o endereço/destino da loja.
3. **Given** a galeria/portfólio, **When** o visitante interage ou rola, **Then** vê os arranjos com apresentação dinâmica e animada, com desempenho fluido e sem travar a navegação.
4. **Given** os horários de funcionamento configurados, **When** o visitante consulta a seção de localização, **Then** vê os horários e (se aplicável) uma indicação de aberto/fechado no momento.

---

### Edge Cases

- **Conteúdo ausente**: como a página se comporta quando uma seção opcional não tem dados (sem depoimentos, sem segunda foto do dono, sem redes sociais)? → a seção é omitida sem deixar lacunas visuais.
- **WhatsApp indisponível**: o que acontece quando o dispositivo não tem WhatsApp instalado? → o link recorre à versão web do WhatsApp; também há telefone/e-mail como alternativa visível.
- **Falha no envio do formulário**: e se o e-mail não puder ser entregue (indisponibilidade do serviço de envio)? → o visitante recebe mensagem de erro clara e uma alternativa de contato (WhatsApp/telefone), sem perder o texto digitado.
- **Envio abusivo/spam do formulário**: como evitar abuso e robôs? → o formulário aplica proteção anti-spam e limita envios repetidos.
- **Imagens pesadas/lentas**: como a página se comporta em conexão móvel lenta? → imagens são otimizadas e carregadas progressivamente, sem bloquear o conteúdo principal.
- **Conteúdo muito longo ou muito curto**: textos do dono/serviços com tamanhos variados não devem quebrar o layout.
- **Mapa/localização indisponível**: se o mapa não carregar, o endereço textual e o botão de rotas continuam funcionando.
- **Acessibilidade de movimento**: visitantes que preferem menos animação (configuração do sistema) devem ter as animações reduzidas/desativadas automaticamente.
- **Idioma e formatos locais**: telefone, endereço e horários seguem o padrão brasileiro (pt-BR).

## Requirements *(mandatory)*

### Functional Requirements

**Conteúdo e reusabilidade (template)**

- **FR-001**: O sistema MUST renderizar toda a landing page a partir de um único arquivo de configuração/conteúdo tipado dentro do projeto, separado do layout, contendo identidade, textos, imagens, produtos, serviços, depoimentos, contatos, localização e horários.
- **FR-002**: O operador MUST conseguir substituir integralmente o conteúdo de um negócio por outro editando apenas esse arquivo de conteúdo e republicando, sem alterar o layout ou o código de apresentação e sem necessidade de CMS externo ou painel administrativo.
- **FR-003**: O sistema MUST aplicar a identidade visual definida na fonte de conteúdo (paleta de cores e logotipo) de forma consistente em todas as seções.
- **FR-004**: O sistema MUST omitir de forma elegante qualquer seção ou elemento cujo conteúdo opcional não esteja preenchido, sem exibir placeholders, lacunas ou layout quebrado.

**Navegação e estrutura**

- **FR-005**: O sistema MUST apresentar uma estrutura de seções temáticas de floricultura, incluindo no mínimo: destaque inicial (hero), apresentação da loja, portfólio/galeria de arranjos, serviços por ocasião, sobre o dono, depoimentos, localização e contato.
- **FR-006**: O sistema MUST oferecer navegação para as principais seções e manter uma ação de contato sempre acessível (visível ou a um clique de distância) durante toda a navegação.
- **FR-007**: O sistema MUST agrupar os arranjos por categorias/ocasiões relevantes de floricultura (ex.: casamentos, aniversários, condolências, datas comemorativas, eventos corporativos, assinaturas/entrega recorrente), conforme o conteúdo configurado.

**Contato — WhatsApp**

- **FR-008**: O sistema MUST permitir iniciar uma conversa de WhatsApp com o número configurado da loja a partir de ações de contato na página.
- **FR-009**: O sistema MUST pré-preencher a mensagem inicial do WhatsApp com um texto padrão configurável (e, quando aplicável, referenciar o produto/serviço de origem do clique).
- **FR-010**: O sistema MUST recorrer à versão web do WhatsApp quando o aplicativo não estiver disponível no dispositivo.

**Contato — Formulário e e-mail**

- **FR-011**: O sistema MUST oferecer um formulário de contato com, no mínimo, nome, meio de contato (e-mail e/ou telefone) e mensagem.
- **FR-012**: O sistema MUST validar os campos do formulário e impedir o envio quando obrigatórios estiverem ausentes ou inválidos, indicando claramente o que corrigir.
- **FR-013**: O sistema MUST entregar as mensagens enviadas pelo formulário por e-mail ao endereço configurado da loja.
- **FR-014**: O sistema MUST exibir confirmação clara de sucesso após o envio e, em caso de falha, mensagem de erro com alternativa de contato, preservando o texto já digitado.
- **FR-015**: O sistema MUST proteger o formulário contra spam e envios abusivos automatizados.
- **FR-028**: O sistema MUST exibir um aviso de privacidade (com link para o texto completo) e exigir um checkbox de consentimento obrigatório, conforme a LGPD, antes de permitir o envio do formulário de contato; o envio MUST ser bloqueado enquanto o consentimento não for marcado.

**Localização**

- **FR-016**: O sistema MUST exibir a localização da loja com endereço textual e mapa, além de horários de funcionamento.
- **FR-017**: O sistema MUST oferecer uma ação "Como chegar" que abra o aplicativo/serviço de mapas do dispositivo com o destino da loja.
- **FR-018**: O sistema MUST manter o endereço e a ação de rotas funcionais mesmo que o mapa interativo não carregue.

**Dono e credibilidade**

- **FR-019**: O sistema MUST exibir uma seção sobre o dono com foto(s) e biografia/história.
- **FR-020**: O sistema MUST exibir depoimentos de clientes quando configurados.

**Apresentação visual e dinâmica**

- **FR-021**: O sistema MUST apresentar o portfólio de arranjos e os elementos de destaque com animações de UI na própria página (transições, parallax, reveal-on-scroll, microinterações) que reforcem a temática de floricultura, sem comprometer a legibilidade nem a fluidez da navegação. NÃO está no escopo vídeo renderizado/gerado programaticamente; mídias de vídeo só aparecem se forem fornecidas como conteúdo (ver Assumptions).
- **FR-022**: O sistema MUST reduzir ou desativar automaticamente as animações quando o visitante tiver configurado preferência por menos movimento.
- **FR-023**: O sistema MUST manter um design limpo e profissional, evitando uso excessivo de emojis e aparência genérica.

**Responsividade e acessibilidade**

- **FR-024**: O sistema MUST ser totalmente responsivo e utilizável em larguras de tela a partir de dispositivos móveis pequenos até telas grandes (desktop), sem rolagem horizontal indevida nem sobreposição de elementos.
- **FR-025**: O sistema MUST ser navegável por teclado e compatível com leitores de tela, com contraste de cores e textos alternativos adequados nas imagens.

**Mídia e desempenho**

- **FR-026**: O sistema MUST otimizar e carregar imagens de forma progressiva, sem bloquear a exibição do conteúdo principal.

**Conteúdo padrão (demonstração)**

- **FR-027**: O sistema MUST acompanhar um conjunto de conteúdo de demonstração coerente (floricultura fictícia, porém realista) para apresentações iniciais antes da inserção dos dados de um cliente real.

### Key Entities *(include if feature involves data)*

- **Perfil do Negócio**: identidade da floricultura — nome, slogan, descrição/proposta de valor, logotipo, paleta de cores e textos institucionais.
- **Dono**: nome, foto(s) e biografia/história apresentada na seção de credibilidade.
- **Item de Portfólio / Arranjo**: nome, descrição, imagem(ns), categoria/ocasião e, opcionalmente, faixa de preço ("a partir de").
- **Serviço por Ocasião**: tipo de ocasião (casamento, aniversário, condolências, eventos, assinatura), descrição e imagem/ícone associado.
- **Depoimento**: nome do cliente, texto do depoimento e, opcionalmente, avaliação e foto.
- **Canais de Contato**: número de WhatsApp, e-mail de destino, telefone e links de redes sociais.
- **Localização**: endereço, coordenadas/ponto no mapa, horários de funcionamento e instruções de acesso.
- **Mensagem de Contato (Lead)**: nome do visitante, meio de contato, mensagem e (quando aplicável) produto/serviço de interesse de origem.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A partir de qualquer seção da página, um visitante consegue chegar a uma ação de contato (WhatsApp ou formulário) em no máximo 1 clique/toque.
- **SC-002**: O conteúdo principal da página fica visível em até 2,5 segundos em uma conexão móvel típica.
- **SC-003**: A página é totalmente utilizável (sem rolagem horizontal indevida nem sobreposição) em larguras de tela de 320 px a 1920 px.
- **SC-004**: Um operador consegue substituir todo o conteúdo de um negócio por outro (textos, imagens, cores, contatos, localização) em menos de 30 minutos, sem editar layout, e ver a página refletir 100% do novo negócio.
- **SC-005**: Pelo menos 95% dos envios válidos do formulário resultam em e-mail entregue à loja; falhas exibem alternativa de contato sem perda do texto digitado.
- **SC-006**: A página atinge nível de acessibilidade equivalente a WCAG 2.1 AA nos fluxos principais (navegação por teclado, contraste e textos alternativos).
- **SC-007**: As animações da página são percebidas como fluidas e não bloqueiam a interação (sem travamentos perceptíveis ao rolar ou interagir).
- **SC-008**: Quando o visitante prefere menos movimento, 100% das animações não essenciais são reduzidas ou desativadas.
- **SC-009**: Em uma amostra de avaliadores, pelo menos 80% conseguem, em até 1 minuto, identificar o que a loja oferece e como entrar em contato, na primeira visita.

## Assumptions

- **Idioma e mercado**: o público é brasileiro; idioma pt-BR e formatos locais (telefone, endereço, horários, moeda).
- **Página única**: trata-se de uma landing page de página única com âncoras de navegação; não há múltiplas rotas/páginas internas além de eventuais avisos legais.
- **Não é e-commerce transacional**: não há carrinho, pagamento online nem checkout; a venda/orçamento ocorre via WhatsApp, e-mail ou telefone. O portfólio é vitrine, não loja virtual.
- **Um negócio por publicação**: cada publicação representa uma floricultura; a reusabilidade se dá pela troca de conteúdo, não por multi-tenant simultâneo.
- **Provisão de conteúdo**: imagens, textos, fotos do dono, dados de contato e localização são fornecidos pelo operador/cliente; o produto inclui conteúdo de demonstração realista para apresentações iniciais.
- **Envio de e-mail**: o envio de mensagens do formulário usa um serviço de e-mail configurável; o endereço de destino é definido na fonte de conteúdo.
- **WhatsApp**: o número de WhatsApp da loja é válido e habilitado para receber mensagens; o contato usa o mecanismo padrão de "clique para conversar".
- **Mapa/localização**: a exibição de mapa e a ação de rotas dependem de um serviço de mapas externo; o endereço textual é sempre fornecido como alternativa confiável.
- **Privacidade (LGPD)**: os dados enviados pelo formulário destinam-se exclusivamente ao contato comercial da loja; o formulário exibe aviso de privacidade com link e exige consentimento explícito (checkbox obrigatório) antes do envio.
- **Modelo de conteúdo**: o conteúdo de cada negócio vive em um único arquivo de configuração tipado dentro do projeto; trocar de cliente significa editar esse arquivo (e os assets referenciados) e republicar.
- **Sem autenticação / sem CMS**: não há login, contas de usuário, área administrativa nem CMS externo; a edição de conteúdo é feita pelo operador diretamente no arquivo de conteúdo do projeto.
