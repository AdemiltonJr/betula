# Regra de frase e diferenciais centralizados — 04/12/2026 (Claude Code, quarta rodada)

Pedido do dono: o começo de uma frase não fica pendurado no fim da linha ("…de serviços. Atua na / condução…", "…e áreas. Especialista", "…e futuros. E quem"). Resolvido em `src/scripts/frases.js` (carregado em Base.astro): mede no navegador e, se o pedaço da frase nova no fim da linha ocupa menos de 45% da largura, a frase desce inteira (<br class="quebra-frase">); refaz ao redimensionar e ao trocar depoimento. Também prende a última palavra de cada frase à anterior (sem palavra sozinha) e "Bétula RH" nunca se separa. Nenhum texto muda. Medido em 1440, 1280, 1024 e 390 px: zero frase pendurada, zero palavra sozinha. Diferenciais e etapas em largura de 1120 px centralizada (antes colados na margem de 80 px).

# Quebras de linha e equipe no celular — 04/12/2026 (Claude Code, terceira rodada, mesma branch)

Medido com script (palavra sozinha na última linha, linha curta no meio do parágrafo) em 1440 e 390 px. Corrigido: topo no celular ("conectamos empresas / a profissionais" — a quebra fixa do computador some só no celular; HTML intocado); "Etapas do / processo seletivo" sem quebra fixa (espaço acrescentado depois do <br> em Story.astro); blocos curtos com text-wrap: balance (diferenciais, etapas, intro da equipe, biografias no computador, fechamento); depoimentos com pretty. Equipe no celular: foto 220→136 px, nome 19 px, bio 15/1.5 com 36ch e pretty (zero palavra sozinha medida). Resultado do script: zero problemas no computador; no celular restam só quebras intencionais (duas frases em blocos separados, dois parágrafos no depoimento).

# Versão refinada — 04/12/2026 (Claude Code, segunda rodada, branch claude/betula-refinada-20261204)

Sobre a uniformidade. Diferenciais: seção inteira em verde, introdução fixa à esquerda (sticky), cinco blocos em lista editorial à direita com linhas finas, títulos em pêssego e texto creme; emblema original como marca d'água grande (opacidade .14). Etapas no mesmo desenho (intro fixa 5/12, passos 7/12, mais compactas). Equipe sem a faixa pêssego isolada: título no padrão dos demais, linha fina de separação, legenda e link centralizados em 17px. Depoimentos e fechamento sem as barras pêssego de 24px. Correção do "Etapas doprocesso" no celular. Textos literais, ordem, fotos e hero intocados. Teste abertura-editorial atualizado para o novo contrato (sem 5 colunas/sanfonas/botões; linhas finas permitidas). Só prévia.

# Uniformidade — 04/12/2026 (Claude Code, a pedido do Ademilton)

Auditoria apontou 6 tamanhos de título de seção (34/58/44/21/50/40 px; três maiores que o H1 do hero), tracking até -0.055em (abaixo do piso -0.04em), H3 em 4 padrões, texto corrido em 16–20 px e 3 tons, respiro de seção de 32 a 128 px. Causa: quatro camadas de CSS sobrepostas sem escala comum. Correção numa camada única `src/styles/uniformidade.css` (importada por último em Base.astro): H2 38/28, H3 24/21 (nomes da equipe 21), texto 18/17 em #33403d, respiro clamp(64px,7vw,104px). Hero, textos, ordem, fotos e cores de marca intocados. Branch `claude/betula-uniformidade-20261204` sobre a do José; só prévia. Desfazer: remover o import.

# Refinamento vigente — emblema original — 04/12/2026

Hero aprovado: intocável nesta rodada. Cinco blocos diferenciais preservados exatamente, inclusive geometria e deslocamento do último. Somente abertura verde: emblema círculo/árvore SEM escrita, recorte autorizado de logo-cream.png em (549,0,1383,834), pixels RGBA originais preservados em emblema-cream-original.png, 834×834. Escala440px desktop/300px móvel, recorte de composição apenas via overflow da abertura, máscara radial elíptica suave no próprio símbolo (não overlay sobre texto). Slot mantém altura anterior para preservar posição absoluta dos diferenciais e demais seções. Texto, paleta e fontes intactos. Apenas prévia na branch atual, revisão independente pelo pai pendente.

# Histórico — abertura editorial — 04/12/2026

Pedido posterior supera as cinco colunas (rejeitadas) e o esboço aberto anterior. Apenas hero (quebra literal após profissionais, sem adicionar vírgula inexistente no original) e seção Como trabalhamos / nossos diferenciais. Abertura verde mais alta com logo original logo-cream.png, sem recoloração, título e introdução associados à marca. Cinco blocos integrais abertos: duas colunas amplas de leitura, último bloco deslocado para dentro, títulos sempre acima do texto e separadores curtos sem células, caixas, ilustrações ou sanfonas. No móvel, marca seguida de introdução e blocos em fluxo natural. Fontes/paleta originais; corpo18px, introdução19px desktop/18px móvel. Não se exige mais caber toda a seção numa única tela; altura deriva do conteúdo, sem faixas gigantes por diferencial. Demais áreas aprovadas preservadas por diff e comparação real de conteúdo/geometria. Branch jose/betula-abertura-editorial-20261204 sobre0701135, apenas prévia; revisão independente pelo pai pendente, não aprovação nem produção.

# Histórico superado — quadro em cinco colunas — 01/12/2026

A pedido do Adm, substituir somente os diferenciais por quadro compacto com cinco colunas lado a lado no desktop, lembrando estrutura de tabela de preços SEMpreços. A alternativa ilustrada anterior foi rejeitada pelo dono por altura/ícones grandes e permanece preservada em outra branch. Nesta opção não há ícones/ilustrações, botões ou texto oculto. Cabeçalhos areia, corpo branco, linhas1px, fontes e paleta da marca; corpo17pxdesktop/18móvel. Subgrid alinha títulos/parágrafos; todos os textos literais preservados, inclusive introdução verde compactada. Tablet2colunas/móvel1coluna em fluxo natural, nunca scrollinterno. QA11viewports prova encaixe da seção com headerfixo até1366×638(523pxem545disponíveis); janela1280×500 segue em fluxo sem esconder. Original396fea8 e alternativa67eb075 preservadas com branches/prévias/tags. Contrato em DIFERENCIAIS-COLUNAS-2026-12-01.md. Somente prévia, não escolha definitiva nem publicação oficial.

# Ajuste vigente — imagem centralizada sem fade no celular — 01/12/2026 às17h11

Orientação posterior do Ademilton substitui o fade no topo: em até600px, foto centralizada de ponta a ponta, sem faixa branca assimétrica e sem fade em nenhuma borda. Object-position:center, mesma altura/posição vertical; largura compensa igualmente as margens do container(40px,32px até350), sem100vw e sem overflow. Coluna móvelminmax(0,1fr) evita crescimento intrínseco do grid. Desktop/tablet>600, textos, demais espaçamentos e seções intactos. QA7larguras comprova imagemx0/larguradaáreavisível, máscara none no celular e geometriatexto/desktop inalterada.35testesPASS. Só prévia, oficial intocado.

# Histórico — hero apenas no celular, fade no topo superado — 01/12/2026 às17h03

A pedido do Ademilton, em telas até600px a foto do hero não tem mais fade à esquerda: usa uma transição suave somente no topo (opaca a partir de22% da altura), sem fade inferior nem lateral. Mesmo arquivo, enquadramento, dimensões, textos e espaçamentos. Em601px/tablet e desktop, máscara horizontal anterior preservada. QA antes/depois em7larguras confirmou geometria idêntica de hero/foto/título/CTA/equipe/contato e texto inalterado;35testes passam. LogoQuintal/bioGeorgia/avaliações completas/pares da equipe permanecem concluídos. Só prévia; oficial intocado.

# Histórico — logo fornecida vinculada, quatro itens implementados — 01/12/2026 às16h40

O Ademilton informou que o Claude Code baixou a logo e forneceu `public/assets/img/cli-quintal-das-borboletas.png`. Arquivo conferido visualmente e ligado diretamente à entrada única Quintal das Borboletas na lista de clientes. PNG500×500 e bytes preservados, sem recorte, geração, filtro ou recoloração. Para leitura da marca quadrada, somente seu slot tem104px de altura no desktop e96px no móvel; demais logos mantêm dimensões, alinhadas verticalmente ao centro. Carrossel/pausa/teclado e cópia decorativa aria-hidden preservados. TesteTODO removido e referência atualizada para o nome EXATO fornecido;34/34PASS, semTODO ou skip. Bloqueio anterior encerrado, não pedir arquivo novamente.

Bio nova da Georgia, seis avaliações/21parágrafos completos sem botão ou caixa interna e paresGeorgia/Bianca eKeila/Jullyana reconferidos em QA final; círculos/center/hero/respiro preservados. Quatro itens implementados para apresentação; revisão independente final solicitada. Não equivale a publicação oficial, que continua não autorizada.

# Histórico — biografia e avaliações completas; logo então pendente — 01/12/2026

Instrução direta do Ademilton supera os resumos anteriores: a bio de Georgia foi recebida literalmente e aplicada, incluindo Assessment, avaliação de competências e identificação de potencial. As seis avaliações existentes em candidate-reviews/client-reviews agora exibem os21parágrafos integrais, sem botão Ler avaliação completa, sem trecho curto e sem caixa interna de rolagem. Mantidos texto literal, autoria, fontes, abas/setas e fundo/degradê. Corpo18–20px em fluxo natural; semJavaScript todos os relatos completos continuam acessíveis. Não há necessidade de material novo para bio/avaliações e essas pendências anteriores estão encerradas nesta prévia.

Pares da equipe já corretos e reconferidos: Georgia/Bianca na segunda linha, Keila/Jullyana na terceira, círculos/alinhamento central/grade2–3–2 preservados. Hero enxuto e demais áreas mantidos.

Quintal das Borboletas incluído SOMENTE POR NOME via fallback existente. A logo oficial foi localizada no HTML do site fornecido (`/wp-content/uploads/2025/10/LOGO.webp`,500×500 evariantes), mas servidor encerra conexões/downloads/API/navegador e não há cópia no Wayback. Não foi baixada nem inventada marca, não foi usada outra logo nem recolorida. Arquivo original solicitado ao dono. **Entrega parcial: falta a logo em cores originais.** Teste de aceitação correspondente permanece TODO explícito e falha pela ausência do arquivo; não declarar todos os itens concluídos ou34PASS.33testes passam e1TODO documenta a parte bloqueada. Apenas prévia; sem publicação oficial.

# Histórico — hero enxuto e foto preenchendo a direita — 01/12/2026 às15h36

O Ademilton esclareceu que o degradê deve existir **somente na união horizontal da imagem com a escrita**. Foto original agora ocupa toda a altura e a borda direita do hero desktop, sem fade no topo, no fundo ou à direita. Textura de troncos mantida no branco, ligeiramente mais perceptível. No celular, foto abaixo do texto em fluxo natural, também sem fades verticais. A autorização explícita de enxugar a escrita supera a obrigação anterior de exibir os dois parágrafos longos na abertura: mantidos título e localização, com uma frase-resumo proposta — “Desde 2012, conectamos empresas a profissionais alinhados à sua cultura e às necessidades de cada posição.” — e um botão. Frase deriva dos textos anteriores; não é transcrição literal da cliente nem aprovação final editorial. Originais preservados nas fixtures históricas, não duplicados nem escondidos na página. Menus mantêm acesso a equipe/etapas; links/assinatura secundários retirados somente do hero.

Mais respiro sem mudar identidade ou conteúdos posteriores: abertura dos diferenciais80px, lista64px/gaps56px; equipe72px superior/112px inferior, intervalo64px após introdução e entre linhas de perfis (48px móvel), processo128px (80px móvel). Molduras circulares/centralização/ordem2–3–2/fotos/bios e fechamento empresarial preservados. Testes passam a exigir o resumo autorizado e conteúdo literal integral fora da abertura. Fonte atual `tests/fixtures/2026-12-01-hero-enxuto.md`. Apenas prévia; oficial intacto.

# Histórico — rodada anterior — correções diretas do Ademilton, 01/12/2026 às15h16

A autorização direta encerra a coleta anterior e supera interpretações divergentes do resumo da reunião. Restaurados os círculos nas sete fotos da equipe; biografias centralizadas no desktop e móvel, mantendo fotos/nomes/textos/ordem2–3–2. A retirada anterior dos círculos não era preferência da cliente. Abertura agora com textura original de troncos em todo o fundo branco e imagem do bosque dissolvida por degradês laterais/verticais, sem recorte de caixa. Texto literal/localização e imagem original preservados, sem geração. Hero considera largura e altura útil da janela após cabeçalho; espaçamentos, medida e escala se adaptam a janelas baixas. Body17–18px no desktop,18px no móvel; não há ocultação de conteúdo nem altura máxima que corte texto, e o móvel mantém fluxo natural. Testado em12viewports, incluindo desktop901×600,1024×600,1280×500,1366×638,1440×900 e1920×1080; hero e ações cabem nos nove desktop testados. Fora dessa matriz, conteúdo pode continuar em fluxo, não deve ser truncado.

Fechamento com título28–40px, coerente com demais seções: “Encontre os profissionais que sua empresa precisa.” Botão: “Quero contratar para minha empresa”. Redação empresarial proposta dentro da autorização de melhorar a frase ambígua, sem promessa de resultado. Demais áreas e decisões anteriores preservadas. Bio atualizada de Georgia/depoimentos novos continuam não recebidos; não inventados nem considerados aprovados. Apenas prévia; produção intacta.

# Histórico — ajustes da reunião — 01/12/2026, prévia de conferência

Fonte: recado formal r59f4d (Maestro), reunião G202612011343-reuniao-iniciada-as-2026-12-01; escopo em `tests/fixtures/2026-12-01-reuniao-escopo.md`. Refinamento sobre cf7ba1d, não redesign. Abertura literal e localização preservadas; textura original dos troncos reaproveitada suavemente atrás da apresentação consolidada. Diferenciais com medida mais ampla em duas colunas, títulos acima dos textos e quebra cuidada; parceria ocupa a última linha. Etapas apenas com títulos e resumos, sem aprofundamentos. Equipe mantém sete perfis e grade 2–3–2; Bianca passa à segunda linha com Georgia, Keila desce; retratos quadrados sem recorte circular, fonte de biografias 16px desktop. Nenhuma foto ou biografia inventada. Biografia atualizada de Georgia não localizada: a versão anterior permanece na prévia, pendente do material.

Carrossel de clientes preservado. Depoimentos preservam fundo/degradê e exibem somente os trechos literais existentes, sem expansores ou caixa de rolagem; textos integrais permanecem nas fontes de dados e a validação final das avaliações continua pendente. FAQ adiado à primeira atualização e preservado em `DeferredFAQ.astro`, sem importação no lançamento. `Hiring.astro` também fica preservado, mas não renderizado. Canal de currículos mantido no rodapé; duplicação de públicos retirada do fechamento. Redação de CTAs conservada, apenas destinos apontam para o contato existente. Navegação acompanha a estrutura final. Só prévia; produção exige o fluxo de aprovação de publicação do dono.

Conferência documental: arquivo exato do resumo não acessível diretamente neste ambiente. Em resposta rd648b ao pedido c4db00, o Maestro conferiu o resumo e metadados do mesmo ID: casa clientes, status aprovada, aprovação 01/12 às 13h50 BRT, executor José. Repassou o conteúdo operacional aprovado, compatível com este patch, e confirmou que textos antigos de “aguardando aprovação” no corpo não refletem o estado atual. A biografia nova continua ausente; a antiga não é apresentada como atualização. Avaliações finais também pendentes. Não confundir execução desta prévia com lançamento.

---

# Ajuste anterior — 01/12/2026: apresentação inicial reunida

Na mesma prévia de 27/11, a pedido do Ademilton com texto literal da Luciana: localização “Base em Campinas | Projetos em todo o Brasil”; retirado o rótulo isolado “Recrutamento & seleção” abaixo do logo, sem alterar o título principal. Os dois parágrafos institucionais ficam juntos sob esse título na abertura. O segundo foi movido de Quem somos, sem duplicação; a seção esvaziada foi consolidada na abertura, que conserva a âncora `#experiencia` do menu, e o link de equipe acompanha o texto. Sem redesign, cortes ou reescrita. Tipografia do segundo parágrafo igual à do primeiro, 20px desktop/18px móvel, sem reduzir para fazer caber. Identidade e demais seções preservadas. Fixture `tests/fixtures/2026-12-01-abertura-luciana.md`. Apenas prévia, não publicação oficial.

# Referência preservada — 27/11/2026: visual anterior, textos atualizados

O Ademilton escolheu retomar a apresentação de https://betula-seven.vercel.app (main8ce09f8), anterior às alternativas de18/11. Preservar hero em duas colunas com bosque, logo, paleta, fontes, retratos circulares na grade existente, etapas, clientes, depoimentos e contatos. Não importar composição orgânica, trilho de equipe, sticky de diferenciais nem sanfonas das alternativas.

A branch `jose/betula-textos-equipe-20261127` reutiliza o patch literal de17/11 preservado em `jose/texto-luciana-depoimentos` (36440de), pois já aplica esses textos sobre esse mesmo visual; não parte da alternativa mais recente. Sete perfis completos: cinco anteriores, Jullyana Oliveira (foto existente + nome/biografia recebidos27/11) e Bianca Mendes (foto+nome/biografia recebidos27/11). Textos sem cortes, reescrita ou cargos novos. Grade mantém retratos220px; no desktop a partir de1024px distribui2–3–2, com colunas iguais e linhas centralizadas; uma coluna em celular para leitura das biografias, sem caixas, botões ou novos efeitos. Ajuste27/11 solicitado pelo Ademilton para uniformizar a equipe: ordem, textos, fotos e dimensões preservados; tablet/celular sem mudança geométrica em relação à prévia anterior.

Fixtures: `tests/fixtures/2026-11-17-texto-novo-luciana.md` e `tests/fixtures/2026-11-27-equipe.md`. Fonte da foto Bianca: anexo enviado pelo Ademilton, preservado em `../betula-pedidos/materiais/2026-11-27/`; 400×400, sem retoque ou geração. Foto Jullyana preexistente e autorizada em18/11. Apenas prévia separada; nenhuma publicação oficial autorizada nesta etapa.

---

# Revisão anterior — 16/09/2026

Preservar a paleta institucional da revisão de 11/09. Faixas pêssego ocupam toda a largura, com conteúdo alinhado ao container. Quem somos centralizado sobre o fundo original de troncos; Como fazemos em verde, compacto e centralizado. Fotografias reais de Luciana e Vanessa na abertura, sem molduras decorativas. Equipe com cinco retratos, incluindo Keila; Jullyana aguarda material. Biografias e textos longos mantêm alinhamento de leitura. Logos originais e interações preservados.

Endereço fiscal removido; contatos separados por público. Não reescrever conteúdo nesta etapa, além das frases fornecidas para Como fazemos.

---

# Revisão anterior — 11/09/2026

A apresentação institucional passa a ser a referência prioritária, conforme o retorno da cliente e orientação do usuário. Verde-petróleo #00525D, branco #FFFFFF e pêssego #F8D6C4; amostras aproximadas do PDF, não códigos oficiais certificados. Verde em ações, títulos e símbolos; pêssego concentrado em faixas; branco predominante. Sem overlay nos logos. Quatro retratos aprovados substituem a foto coletiva. Linguagem direta sobre recrutamento, cultura, vaga e atendimento personalizado.

Análise, fontes e decisões: [ALINHAMENTO_INSTITUCIONAL.md](ALINHAMENTO_INSTITUCIONAL.md). O registro abaixo é histórico e não prevalece sobre esta revisão.

---

# Design System: conexões humanas

Direção orgânica e contemporânea aprovada pelo usuário em 5 de setembro de 2026. Substitui a direção da prévia anterior; materiais históricos permanecem no histórico Git.

## Identidade

Guia original conferido no Google Drive: `1xywe6p5TahotjCOWHnj5_4XWSTr_1PPl`.

- Teal principal #115F61; teal suave #4E8F90 para títulos grandes.
- Off-white #FAFAF8; superfícies suaves derivadas da paleta natural.
- Bronze #7A4A12 para foco; texto de apoio #5C6865.
- Manrope Variable para títulos e Source Sans 3 Variable para corpo, hospedadas localmente.
- Logo e fotografias existentes sem geração de pessoas ou alteração do símbolo.

## Composição

Abertura tipográfica central, retrato em arco à esquerda, fotografia de grupo em moldura orgânica à direita e CTA central. No celular, mensagem e CTA precedem as duas fotografias. Container até 1280px, margens de 20px no celular. Botões discretamente arredondados, superfícies sem sombras pesadas.

O seletor apresenta necessidade, explicação e contato. Processo em quatro etapas conectado por um tronco e ramificações; introdução fixa durante o trecho no desktop. Equipe em fotografia ampla com proporção que preserva rostos. FAQ nativo e encerramento claro.

## Interação e acessibilidade

Seleção por botões com aria-pressed, atualização em aria-live, cargo opcional com label e limite de 160 caracteres. Menu acessível com Escape e retorno do foco. Links diretos sem JavaScript. Animações de entrada e ativação do processo sem listener de scroll; prefers-reduced-motion remove movimento. Foco visível e sem rolagem bloqueada.

## Conteúdo

Contato utiliza a fonte central existente, ainda sujeita a confirmação antes de publicação. Não apresentar logos de clientes, métricas ou depoimentos ainda não validados. Não atribuir cargos individuais às fotografias.

## Revisão: árvore e cobre

Ajuste solicitado pelo usuário em 5 de setembro de 2026: reduzir a repetição da equipe e ampliar a presença da árvore e do cobre. A abertura usa `bg-bosque.jpg` em arco e o emblema original da árvore em cobre sobre areia. A equipe aparece apenas na seção de apresentação; a foto de reunião do processo foi substituída por grafismo derivado do emblema.

Cobre #7A4A12 aplicado ao título de abertura, trechos destacados, molduras, seleção ativa, progressão do processo e CTA final. Areia #F0E9DE nas opções de contratação e no encerramento. Verde mantém o papel de cor principal para texto e CTA inicial.

Validação local: Astro check sem erros ou avisos; build e 7 testes passam. Playwright em 320, 390, 768, 1024 e 1440px sem overflow ou imagens com falha. Menu, teclado, FAQ, mensagem de WhatsApp, reduced-motion e fallback sem JS conferidos.

Publicação autorizada pelo usuário no projeto Vercel Bétula para avaliação da cliente. Destino verificado: betula-seven.vercel.app.

## Abertura revisada — fotografia provisória

Por aprovação do usuário em 16/09/2026, os dois retratos foram retirados da abertura para evitar hierarquia entre integrantes. Título, mensagem e botão permanecem sobre branco; abaixo, faixa horizontal com bg-bosque.jpg, imagem existente e provisória para avaliação da composição. Retratos ficam somente na seção de equipe. A escolha definitiva da fotografia permanece pendente.

### Abertura em duas colunas — revisão aprovada

Substitui a faixa abaixo do título: mensagem à esquerda, com título compacto e alinhamento à esquerda, e fotografia à direita, aproximadamente metade da composição. Em até 900px, texto e imagem empilham com intervalo compacto. Bosque permanece provisório; demais seções preservadas.

### Textura de Quem somos

Fundo de troncos centralizado com cover em toda a seção. Camada branca de 50% suaviza apenas a textura, preservando contraste e opacidade dos textos.

### Depoimentos: textura restrita à apresentação

Área de avaliação sobre branco. Introdução com pêssego suave e recorte ampliado dos troncos, desaparecendo em direção à avaliação. No mobile, o fundo termina no bloco de apresentação. Textos e funcionamento das avaliações preservados.

### Logo horizontal no cabeçalho

Arquivo original 1044×250 do site oficial: logo-horizontal-oficial.png. Cabeçalho mantém altura de 92/80/74px; marca horizontal tem 260px no desktop e até 230px no celular. Em telas de até 600px, ação de contratação aparece no menu aberto e continua na abertura da página, liberando espaço para leitura da marca.

### Equilíbrio de cabeçalho e avaliações

Logo horizontal reduzido para 220px no desktop e até 205px no celular; tamanho das fontes e altura do menu preservados. Marca escrita como Bétula RH nos textos institucionais; citações literais preservadas. Abas Clientes/Candidatos com seleção por teclado. Texto integral substitui resumo em área de leitura de altura estável, rolável e focável, sem deslocar a seção seguinte. Sem JavaScript, todos os relatos e textos integrais ficam disponíveis.

### Depoimentos de ponta a ponta e logo do rodapé

Degradê e textura agora pertencem à seção inteira, com inset 0, sem margens brancas externas. Respiro dos textos preservado dentro do container. Pêssego parte da borda esquerda e termina em branco à direita. Logo vertical do rodapé preservado e ampliado para 200px no desktop e 180px no celular; no mobile ganha uma linha própria para não comprimir links.

### Rodapé complementar — referência Rhege

Fundo verde-petróleo de ponta a ponta, logo vertical claro, blocos Para empresas / Para candidatos / Acompanhe. Emails definidos pela cliente e redes confirmadas no site oficial em 16/09. Menu duplicado removido; acesso à contratação e volta ao topo preservados. Direitos autorais separados por linha. Sem endereço fiscal. WhatsApp do site antigo (final 1912) diverge do contato existente na prévia (final 9865); não acrescentar número ao rodapé antes de confirmar.
