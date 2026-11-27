# Bétula — textos e equipe na apresentação anterior — 27/11/2026

## Pedido e objetivo

Preservar o visual confirmado pelo Ademilton em https://betula-seven.vercel.app e atualizar o conteúdo institucional e a equipe. Visitante deve entender o serviço, conhecer as profissionais e iniciar uma conversa sobre contratação. Apenas prévia separada; sem autorização de publicação oficial.

## Execução

- Base visual: main8ce09f8. Reutilizado o patch literal de17/11 em jose/texto-luciana-depoimentos36440de, já aplicado sobre essa base, sem as alternativas orgânicas/interativas posteriores.
- Atualizados título/apresentação, Quem somos, introdução e cinco diferenciais, apresentação e biografias da equipe com o texto literal da Luciana. Conteúdo original preservado em fixture17/11.
- Jullyana Oliveira: foto real já autorizada + nome completo e biografia literal recebidos27/11. Não está mais pendente de currículo.
- Bianca Mendes: foto original400×400 e biografia literal recebidas27/11. Sem geração ou retoque; somente recorte circular pelo CSS existente. Foto original preservada em ../betula-pedidos/materiais/2026-11-27.
- Sete integrantes, fotografias e biografias completas. Mantidos logo, fontes, paleta, hero com bosque, grade de retratos, etapas, clientes, depoimentos, contatos e noindex da prévia. Pequenos ajustes de legibilidade já presentes no patch17/11 preservados, incluindo uma coluna no celular. Não importados trilho de equipe, sticky nem novas sanfonas.
- Branch nova: jose/betula-textos-equipe-20261127. Referências main, texto-completo e diferenciais foram lidas remotamente antes do envio; registro em /opt/data/cache/scratch/betula-20261127/refs-antes.json.

## Validação real local

- Novo teste de equipe falhou antes da aplicação por6≠7; após implementação, npm run check:0erros/avisos/hints. npm test:17testes passaram/0falharam; build estático concluído. git diff --check sem erros.
- Fixtures17/11 e27/11 são verificadas integralmente no HTML. Os testes também preservam depoimentos literais e UTF-8, links/âncoras/SEO/noindex e imagens locais. Nenhuma reescrita do texto enviado.
- Chromium/Puppeteer, não aparelho físico:320/390/768/1024/1440px sem overflow horizontal, imagens faltantes ou pageerror; sete perfis com biografia visível e foto carregada em todas. CTA da abertura visível nos cinco tamanhos (altura844no mobile/1000desktop).
-390e1440: tecladoFAQ abre/fecha; seis estados de depoimentos (uma cliente/cinco candidatos), abas e leitura integral abrem/fecham, sem mojibake. SemJS: sete biografias e contato direto disponíveis. QA e capturas em /opt/data/cache/scratch/betula-20261127/qa.json e PNGs.
- Pai abriu e conferiu capturas do desktop/celular, abertura/diferenciais/equipe. Sem corte de rosto, sobreposição ou texto omitido nas integrantes novas. Bianca centralizada na última linha, seguindo o flex-wrap existente.
- Impeccable detector:[]sem achados no patch. Sloplint render:3FAIL/7REFLEX/4WARN; não declarar limpo global. Contraste de opção/campo Hiring são herdados fora deste patch; limite80palavras conflita com biografias literais autorizadas. Warn3+3+1não motivou redesenho da grade escolhida. Contexto legadodeconfiguração Impeccable registrado, sem reparos ou atualização da ferramenta no escopo.

## Estado da entrega

Revisão independente solicitada; aguardar e incorporar parecer antes de declarar pronta. URL e conferência pública serão registradas no relatório de entrega. Site de referência e domínio oficial não alterados por este trabalho.
