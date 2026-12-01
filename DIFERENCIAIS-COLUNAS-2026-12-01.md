# Alternativa compacta — diferenciais em colunas

Última direção do Ademilton em01/12: rejeitou faixas verticais e ícones grandes; quer quadro conciso com informações lado a lado, lembrando organização de tabela de preços, sem preços. Textos integrais e sempre abertos. Parecer anterior não supera essa rejeição.

## Direção e escopo
Cinco colunas de peso igual no desktop, cabeçalhos areia e corpo branco, linhas discretas que agrupam e alinham. Sem ícones, selos, preços, botões ou controle de leitura. Manrope/SourceSans e paleta existentes. Fonte17px/1.45 desktop;18px móvel. Subgrid alinha títulos e início dos parágrafos sem altura máxima/corte.

Abertura verde da própria seção compactada, sem cortar uma palavra. Em até1000px,duascolunas e último bloco largo;até600,uma coluna para não comprimir leitura nem introduzir scrollhorizontal. Em janela muito baixa, fluxo normal vale mais que esconder conteúdo ou reduzir fonte.

## Encaixe comprovado
QA real verifica seção inteira MAIS cabeçalho fixo em1024×768,1280×720,1366×638,1366×768,1440×900 e1920×1080. Em1366×638,seção523px dentro dos545px disponíveis. Em1280×500,não cabe numa tela: texto segue aberto em fluxo normal. Não prometer encaixe universal com qualquer zoom/altura.

## Preservação
Nova branch jose/betula-diferenciais-colunas-20261201 a partirde396fea8. Referência jose/betula-textos-equipe-20261127/396fea8 e alternativa ilustrada jose/betula-diferenciais-ilustrados-20261201/67eb075 preservadas com prévias e tags. Oficial/main intocada. Só seção dos diferenciais é trocada por CompactDifferences.astro; textos e medidas das demais áreas comparados antes/depois em11viewports. Sem nova imagem/raster/JS/dado.

37testes/check44arquivos0/0/0/Impeccable[]; revisão independente solicitada. A aprovação final do dono entre opções continua necessária. Não publicar.
