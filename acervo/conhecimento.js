/* ==========================================================================
   Acervo Suri · Base de conhecimento pesquisável
   --------------------------------------------------------------------------
   Cada item vira um resultado na aba "Pesquisar" do Acervo.
     cat    → id de categoria (ver CATS)
     title  → pergunta ou nome do assunto (pesa mais na busca)
     body   → resposta em texto corrido
     pitch  → (opcional) frase pronta para copiar e usar com o cliente
     tags   → sinônimos e termos que o vendedor pode digitar
     links  → onde aprofundar: '#sec-<id>' abre a seção no Acervo;
              '../pasta/...' abre outra página do HUB; http(s) abre fora
   Para adicionar conhecimento novo, inclua um item no array KB.
   ========================================================================== */
(function (w) {
  var CATS = {
    institucional: 'Institucional',
    produto: 'Produto',
    ia: 'IA · Suri Assistant',
    operacao: 'Atendimento',
    shop: 'Loja · Suri Shop',
    campanhas: 'Campanhas',
    fluxos: 'Fluxos',
    metricas: 'Métricas',
    implantacao: 'Implantação',
    materiais: 'Materiais e demos',
    objecoes: 'Objeções',
    meta: 'Precificação Meta',
    descoberta: 'Descoberta'
  };

  var KB = [
    /* ---------------- INSTITUCIONAL ---------------- */
    {
      cat: 'institucional',
      title: 'O que é a Suri?',
      body: 'Suri by ChatbotMaker é uma empresa especializada em inteligência artificial aplicada a canais conversacionais. Surgiu para resolver um problema comum no comércio digital: as empresas recebem muitas mensagens de clientes, mas têm dificuldade em transformar essas conversas em vendas. A Suri automatiza o atendimento e conduz o cliente até a finalização da compra dentro da própria conversa. Hoje é Suri Shop by TOTVS: a TOTVS concluiu a aquisição da Suri.',
      tags: ['empresa', 'chatbot maker', 'chatbotmaker', 'totvs', 'aquisição', 'quem somos', 'história', 'sobre'],
      links: [{ href: '../playbook/index.html', label: 'Playbook · Sobre a Suri' }]
    },
    {
      cat: 'institucional',
      title: 'Missão, visão e valores',
      body: 'Missão: transformar conversas em vendas todos os dias. Visão: tornar a Suri líder em Conversational Commerce até 2027. Valores: fazemos o que precisa ser feito; focamos em resultados; nos desenvolvemos continuamente; somos orientados por dados.',
      tags: ['cultura', 'propósito', 'conversational commerce', '2027'],
      links: [{ href: '../playbook/index.html', label: 'Playbook · Sobre a Suri' }]
    },
    {
      cat: 'institucional',
      title: 'Suri em números',
      body: '+3 mil clientes em todos os estados brasileiros; +50 milhões de pessoas atendidas; 3 bilhões de mensagens trocadas; 90% dos atendimentos já acontecem com apoio de IA generativa. Top 3 Meta BSP em ascensão na América Latina e parceiro Select da Meta (100% oficial). No canal, 35%+ de taxa de conversão e 86% de automação das vendas.',
      pitch: 'Somos mais de 3 mil clientes no Brasil inteiro, +50 milhões de pessoas atendidas e 90% dos atendimentos já com IA, como parceiro oficial da Meta.',
      tags: ['números', 'prova social', 'clientes', 'mensagens', 'bsp', 'meta select', 'parceiro oficial', 'conversão', 'automação', 'estatísticas'],
      links: [{ href: '#sec-topo', label: 'Ver no Acervo' }]
    },
    {
      cat: 'institucional',
      title: 'Parceria Suri Shop e RD Station',
      body: 'A integração com RD Station Marketing é oficial e aparece entre os recursos do módulo de Marketing da Suri Shop, ao lado de Anúncios Click-to-WhatsApp e integração com Pixel/Gerenciador de Anúncios. Para a carteira da RD, é upsell natural: a base que a RD já atende ganha um segundo motivo de contrato, que é vender direto no canal que já usa para conversar com os clientes. RD Station: +14 anos de mercado, +60.000 clientes, +2.000 parceiros e +1.000 colaboradores.',
      pitch: 'Você já monta campanha pra atrair o cliente. Agora ele fecha a compra sem sair da conversa que você criou.',
      tags: ['rd station', 'rd', 'integração', 'marketing', 'upsell', 'cross-sell', 'carteira', 'base', 'parceria'],
      links: [{ href: '#sec-porque', label: 'Ver no Acervo' }]
    },
    {
      cat: 'institucional',
      title: 'Clientes e cases de referência',
      body: 'A apresentação Suri Shop Serviços traz como prova social Pague Menos, Porsche, Sicoob e Sebrae.',
      tags: ['cases', 'logos', 'prova social', 'clientes', 'referência', 'pague menos', 'porsche', 'sicoob', 'sebrae'],
      links: [{ href: '#sec-apresentacoes', label: 'Ver apresentações' }]
    },

    /* ---------------- PRODUTO ---------------- */
    {
      cat: 'produto',
      title: 'O que é a Suri Shop (pitch de 30 segundos)',
      body: 'Suri Shop by TOTVS transforma a conversa de WhatsApp em um canal completo: atendimento com IA, fila organizada, catálogo, pagamento e logística, tudo sem sair do chat. Não é só chatbot: é atendimento + IA + catálogo + pagamento + logística no mesmo fluxo, por isso o ticket da venda é maior.',
      pitch: 'O WhatsApp do seu cliente vira loja, atendimento e time de vendas, sem ele sair da conversa.',
      tags: ['pitch', 'elevator', 'resumo', 'o que vendemos', 'loja no whatsapp', 'visão geral', 'proposta de valor'],
      links: [{ href: '#sec-topo', label: 'Ver no Acervo' }, { href: 'https://youtu.be/IjElN1Jt2ow', label: 'Vídeo: O que é Suri Shop?' }]
    },
    {
      cat: 'produto',
      title: 'Como a conversa vira venda (4 camadas)',
      body: '1) Cliente escreve no WhatsApp, sem app novo nem cadastro (Fluxos). 2) IA e fila organizam: a Suri Assistant tira dúvidas e a Distribuição de Atendimento envia para o agente certo (Habilidades). 3) Catálogo apresenta produto, coleção e desconto dentro do chat, com preço sempre atualizado (Suri Shop). 4) Pagamento fecha: gateway, cupom e hub de logística concluem a venda sem trocar de app (Suri Provider).',
      tags: ['mecanismo', 'como funciona', 'jornada', 'etapas', 'suri provider', 'funil'],
      links: [{ href: '#sec-funciona', label: 'Ver no Acervo' }]
    },
    {
      cat: 'produto',
      title: 'Antes e depois da Suri Shop',
      body: 'Sem Suri Shop: cliente escreve no WhatsApp pessoal do vendedor e nada fica registrado; preço é respondido de cabeça; pagamento e endereço combinados à mão; sem dado de tempo de resposta ou satisfação. Com Suri Shop: IA e fila distribuem para o atendente certo; catálogo mostra produto, preço e cupom validado; pagamento e logística no mesmo fluxo; TME, TMR, TMA e CSAT registrados para provar resultado.',
      tags: ['comparação', 'antes', 'depois', 'dor', 'benefícios', 'whatsapp pessoal'],
      links: [{ href: '#sec-compare', label: 'Ver no Acervo' }]
    },
    {
      cat: 'produto',
      title: 'Por que a RD deve vender Suri Shop',
      body: 'Três motivos: (1) receita nova na mesma base, sem prospecção do zero; (2) a categoria já mudou de canal: o consumidor brasileiro já pesquisa, tira dúvida e compra por WhatsApp, a Suri só organiza essa conversa; (3) produto completo, não só chatbot, então o escopo e o ticket são maiores.',
      tags: ['oportunidade', 'por que vender', 'motivos', 'rd', 'receita', 'ticket'],
      links: [{ href: '#sec-porque', label: 'Ver no Acervo' }]
    },
    {
      cat: 'produto',
      title: 'Dicionário Suri Shop (termos da plataforma)',
      body: 'Termos que aparecem na plataforma: Fluxos (menu de atendimento do chatbot), Habilidades (recursos como IA, horários, distribuição e pesquisa), Suri Assistant (IA generativa), Suri Shop (loja, catálogo, coleções e descontos), Suri Provider (pagamento, logística e campanhas), Campanhas (disparo em massa com template aprovado). O vídeo oficial “Dicionário Suri Shop” explica cada um.',
      tags: ['glossário', 'termos', 'vocabulário', 'dicionário', 'significado'],
      links: [{ href: 'https://youtu.be/rdoM-wql0fk', label: 'Vídeo: Dicionário Suri Shop' }]
    },

    /* ---------------- IA ---------------- */
    {
      cat: 'ia',
      title: 'Suri Assistant: a IA generativa',
      body: 'Assistente de IA treinada na base de conhecimento do próprio cliente para tirar dúvidas de processo. A configuração vem com boas práticas: tom de voz definido, base de conhecimento própria (PDF, DOC ou site) e uma regra explícita de segurança: a IA nunca inventa preço, sempre direciona para o catálogo oficial. É o argumento contra “chatbot todo mundo tem”.',
      pitch: 'A IA não chuta preço nem promessa: ela segue exatamente a base de conhecimento de vocês e delega a venda pro catálogo, que é sempre a fonte oficial.',
      tags: ['ia', 'inteligência artificial', 'gpt', 'chatgpt', 'assistente', 'bot', 'chatbot', 'generativa', 'base de conhecimento', 'llm'],
      links: [{ href: '#sec-habilidades', label: 'Ver argumento' }, { href: '#sec-aprender', label: 'Como configurar' }]
    },
    {
      cat: 'ia',
      title: 'Como configurar a Suri Assistant',
      body: 'Em Habilidades > Perfil > Suri Shop Assistant, ative o assistente no fluxo automático, no atendimento e no Suri Shop. Lá se define nome e gênero do assistente, tom de voz, instruções por tópico, base de conhecimento e temperatura, tudo pela própria plataforma, sem time técnico dedicado.',
      tags: ['configuração', 'setup', 'perfil', 'habilidades', 'ativar ia', 'onde fica'],
      links: [{ href: '#sec-aprender', label: 'Ver telas' }]
    },
    {
      cat: 'ia',
      title: 'Tons de voz da IA',
      body: 'Seis tons de comunicação prontos: Formal e Institucional; Leve e Profissional; Educacional e Profissional; Descontraído e Jovial; Motivacional e Inspirador; Técnico e Detalhista.',
      tags: ['tom', 'voz', 'personalidade', 'estilo', 'linguagem', 'formal', 'descontraído'],
      links: [{ href: '#sec-aprender', label: 'Ver no Acervo' }]
    },
    {
      cat: 'ia',
      title: 'A IA pode inventar informação ou alucinar?',
      body: 'Por desenho, não. A instrução padrão diz que a IA deve basear as respostas exclusivamente nas informações da base de conhecimento, nunca no treinamento geral. A boa prática instrui a IA a nunca informar preço e direcionar ao catálogo. A temperatura vai de Conciso a Criativo: segmentos de risco (jurídico, saúde) pedem mais precisão.',
      pitch: 'A IA só responde com o que está na base de conhecimento de vocês. Preço, ela sempre manda pro catálogo oficial.',
      tags: ['alucinação', 'segurança', 'erro', 'inventar', 'risco de marca', 'temperatura', 'precisão', 'confiável'],
      links: [{ href: '#sec-playbook', label: 'Ver objeção' }]
    },
    {
      cat: 'ia',
      title: 'Temperatura da IA',
      body: 'Ajusta criatividade e variedade das respostas: valores mais altos dão respostas mais criativas; valores mais baixos, respostas mais focadas e previsíveis. Escala de Conciso a Criativo.',
      tags: ['temperatura', 'criatividade', 'conciso', 'criativo', 'ajuste'],
      links: [{ href: '#sec-aprender', label: 'Ver tela' }]
    },
    {
      cat: 'ia',
      title: 'Agentes de IA inclusos: Service Agent e Commerce Agent',
      body: 'No novo plano Suri Shop (Movimento 4), Service Agent e Commerce Agent estão inclusos para todos, sem custo adicional. O Commerce Agent faz a mesma venda com até 3× menos mensagens, reduzindo o custo de mensageria por conversa em ~67% (R$ 1,60 → R$ 0,53).',
      pitch: 'O Commerce Agent já vem incluso no plano e reduz em média 3× as mensagens até o fechamento: ele paga o próprio custo.',
      tags: ['commerce agent', 'service agent', 'agente', 'movimento 4', 'incluso', 'custo ia'],
      links: [{ href: '../meta/quebra-objecoes.html', label: 'Matriz de objeções Meta' }]
    },

    /* ---------------- ATENDIMENTO / HABILIDADES ---------------- */
    {
      cat: 'operacao',
      title: 'Distribuição de Atendimento (Roleta)',
      body: 'Distribui os clientes automaticamente e em ordem entre os atendentes disponíveis, sem escolha manual. Dá para priorizar quem está online, definir limite de atendimentos por agente e manter a fila girando mesmo com todos offline.',
      pitch: 'Ninguém mais escolhe manualmente quem atende. O sistema distribui, respeita o limite por agente e garante que a fila nunca trava.',
      tags: ['roleta', 'fila', 'distribuição', 'atendentes', 'agentes', 'multiatendimento', 'vários atendentes', 'round robin'],
      links: [{ href: '#sec-habilidades', label: 'Ver no Acervo' }]
    },
    {
      cat: 'operacao',
      title: 'Módulo de Horários',
      body: 'Separa horário de atendimento (quando o time responde) de horário de funcionamento (quando a empresa está aberta), inclusive por departamento. Fora do horário, a mensagem automática já sai pronta, e as métricas podem considerar só o horário real de atendimento, sem distorcer o TME com noite e fim de semana.',
      pitch: 'Fora do horário, o cliente recebe resposta na hora, mesmo sem ninguém online, e sabe exatamente quando vai ser atendido.',
      tags: ['horário', 'expediente', 'fora do horário', 'madrugada', 'fim de semana', 'departamento', 'mensagem automática'],
      links: [{ href: '#sec-habilidades', label: 'Ver no Acervo' }]
    },
    {
      cat: 'operacao',
      title: 'Feriados e indisponibilidades',
      body: 'Mensagem automática para feriados (nacional, estadual, municipal), ponto facultativo, recesso, manutenção programada ou qualquer pausa interna. O cliente já sabe o motivo e a previsão de volta antes de perguntar.',
      pitch: 'Todo período de indisponibilidade, feriado, recesso ou manutenção, já vem com aviso automático e previsão de retorno.',
      tags: ['feriado', 'recesso', 'manutenção', 'férias', 'pausa', 'aviso'],
      links: [{ href: '#sec-habilidades', label: 'Ver no Acervo' }]
    },
    {
      cat: 'operacao',
      title: 'Pesquisa de Satisfação (CSAT)',
      body: 'Ao final de cada atendimento, o cliente recebe uma pergunta pedindo nota de 1 a 5, com regra de fallback configurável se não responder. Pode ser configurada por departamento. Gera histórico de CSAT para defender renovação de contrato.',
      pitch: 'Cada atendimento gera uma nota. Em três meses, vocês têm um histórico de CSAT pra mostrar em qualquer reunião de resultado.',
      tags: ['csat', 'nps', 'satisfação', 'nota', 'avaliação', 'pesquisa', 'feedback'],
      links: [{ href: '#sec-habilidades', label: 'Ver no Acervo' }]
    },
    {
      cat: 'operacao',
      title: 'Encerramento Automático',
      body: 'Se o cliente não responde depois de uma mensagem do atendente, a conversa é encerrada por inatividade e volta da fila de Atendimento para o Automático, com aviso educado. Elimina o atendimento fantasma que infla o tempo médio e trava relatório.',
      pitch: 'Nenhuma conversa fica parada pra sempre esperando resposta. O sistema encerra com educação e libera o atendente pra quem está ativo.',
      tags: ['inatividade', 'encerrar', 'fechar conversa', 'fila limpa', 'timeout', 'abandono'],
      links: [{ href: '#sec-habilidades', label: 'Ver no Acervo' }]
    },

    /* ---------------- LOJA ---------------- */
    {
      cat: 'shop',
      title: 'Catálogo dentro do WhatsApp',
      body: 'O lojista monta loja, categorias, produtos, coleções e descontos, e tudo aparece dentro da conversa de WhatsApp. Cupons são validados na jornada antes do pagamento. A IA nunca chuta valor: o catálogo é a fonte oficial de preço.',
      pitch: 'Você já monta campanha pra atrair o cliente. Agora ele fecha a compra sem sair da conversa que você criou.',
      tags: ['catálogo', 'vitrine', 'produtos', 'categorias', 'coleções', 'loja', 'e-commerce', 'ecommerce', 'carrinho'],
      links: [{ href: '#sec-loja', label: 'Ver no Acervo' }]
    },
    {
      cat: 'shop',
      title: 'Cadastro de produtos, categorias, coleções e descontos',
      body: 'Trilha oficial de onboarding em 5 vídeos: O que é Suri Shop?; Dicionário Suri Shop; Cadastro de Produtos e Categorias; Criação de Coleções; Cadastro de Descontos. É a ordem que todo cliente novo segue nas primeiras semanas.',
      tags: ['cadastro', 'cadastrar produto', 'coleção', 'desconto', 'cupom', 'tutorial', 'vídeo', 'onboarding'],
      links: [{ href: '#sec-aprender', label: 'Ver vídeos' }, { href: 'https://youtu.be/bUNppfE3nnI', label: 'Vídeo: Produtos e Categorias' }, { href: 'https://youtu.be/8WqKdGdqLVs', label: 'Vídeo: Coleções' }, { href: 'https://youtu.be/5Wh7qpKmmE4', label: 'Vídeo: Descontos' }]
    },
    {
      cat: 'shop',
      title: 'Pagamento no chat (gateways, Pix, cartão)',
      body: 'O lojista integra diferentes gateways e decide qual usar por loja ou por forma de pagamento. O pagamento acontece dentro do WhatsApp, via Pix, crédito ou débito, e o cupom é validado automaticamente antes de fechar.',
      pitch: 'O pagamento acontece dentro do WhatsApp. Nenhum cliente some no meio do caminho pra outro app.',
      tags: ['pagamento', 'gateway', 'pix', 'cartão', 'crédito', 'débito', 'checkout', 'cobrança', 'link de pagamento'],
      links: [{ href: '#sec-loja', label: 'Ver no Acervo' }]
    },
    {
      cat: 'shop',
      title: 'Logística e frete',
      body: 'A API de logística integra a Suri Shop a hubs de entrega: o pedido fechado no chat já nasce com frete calculado e rastreável, sem planilha nem endereço copiado à mão.',
      pitch: 'Hoje sua equipe copia endereço à mão? A logística entra automática assim que o pedido fecha.',
      tags: ['logística', 'frete', 'entrega', 'envio', 'rastreio', 'etiqueta', 'transportadora', 'endereço'],
      links: [{ href: '#sec-loja', label: 'Ver no Acervo' }]
    },
    {
      cat: 'shop',
      title: 'Integrações (RD Station, Meta Ads, Pixel, ERP)',
      body: 'O módulo de Marketing integra com RD Station Marketing, Anúncios Click-to-WhatsApp e Pixel/Gerenciador de Anúncios da Meta. Há ainda integração com hubs de logística e gateways de pagamento. O repositório do Playbook lista materiais de Integrações e da Integração WinThor → Suri Shop.',
      tags: ['integração', 'api', 'erp', 'winthor', 'pixel', 'meta ads', 'click to whatsapp', 'ctwa', 'rd station marketing'],
      links: [{ href: '#sec-porque', label: 'Ver no Acervo' }, { href: '../playbook/index.html', label: 'Playbook · Repositório' }]
    },

    /* ---------------- CAMPANHAS ---------------- */
    {
      cat: 'campanhas',
      title: 'Campanhas: disparo em massa no WhatsApp',
      body: 'Disparo por planilha, com template aprovado pelo WhatsApp, acompanhamento de entrega, leitura e resposta em tempo real e tags por campanha. Aceita imagem, vídeo ou PDF e só cobra o que é entregue. É a régua de funil da RD aplicada ao WhatsApp.',
      pitch: 'É a mesma régua de campanha que você já roda, só que no canal com a maior taxa de abertura que existe hoje.',
      tags: ['campanha', 'disparo', 'envio em massa', 'broadcast', 'template', 'hsm', 'lista', 'planilha', 'remarketing', 'reativação'],
      links: [{ href: '#sec-loja', label: 'Ver argumento' }, { href: '#sec-aprender', label: 'Ver passo a passo' }]
    },
    {
      cat: 'campanhas',
      title: 'Passo a passo para criar uma campanha',
      body: '1) Baixar a planilha modelo e organizar contatos (coluna “Número” + variáveis). 2) Selecionar um template já aprovado pela API do WhatsApp. 3) Enviar na hora ou agendar e configurar a resposta por botão (comportamento, departamento). 4) Acompanhar entregues, lidos e respondidos em tempo real. Exemplo real: 961 contatos, 788 entregues, 325 lidos.',
      tags: ['criar campanha', 'agendar', 'tutorial', 'como fazer', 'relatório de campanha'],
      links: [{ href: '#sec-aprender', label: 'Ver telas' }, { href: 'https://www.loom.com/share/3369048951444cf9a5286137a7602131', label: 'Loom: Configuração das Campanhas' }, { href: 'https://www.loom.com/share/ea21b59f6fb14968b96c78ecbba79307', label: 'Loom: Campanhas com Botões, Gatilhos e Tags' }]
    },

    /* ---------------- FLUXOS ---------------- */
    {
      cat: 'fluxos',
      title: 'Fluxos: o menu de atendimento do chatbot',
      body: 'No editor visual, o administrador desenha balões com gatilhos (o que o cliente diz) e ações (o que o chatbot faz). Três tipos de gatilho: frases de treino com PLN (reconhece variações), anúncios Meta (Click-to-WhatsApp) e webhooks (sistemas externos). Ações: enviar texto, mídia, localização, capturar dado (nome, e-mail, telefone, documento, variável), botões, lista, transferir e ir para outro fluxo.',
      tags: ['fluxo', 'chatbot', 'menu', 'gatilho', 'ação', 'pln', 'nlp', 'webhook', 'botões', 'lista', 'transferir', 'árvore', 'url'],
      links: [{ href: '#sec-aprender', label: 'Ver telas' }, { href: 'https://www.loom.com/share/dc84d1d6c24a422093da37c70b79a3c2', label: 'Loom: Construir um Fluxo' }, { href: 'https://www.loom.com/share/165a1f0d8dec45428a9acf70dee7c38e', label: 'Loom: Fluxo Simples' }]
    },

    /* ---------------- MÉTRICAS ---------------- */
    {
      cat: 'metricas',
      title: 'TME, TMR e TMA: indicadores de atendimento',
      body: 'TME (Tempo Médio de Espera): quanto o cliente aguarda até o primeiro atendimento. TMR (Tempo Médio de Resposta): quanto o agente leva para responder cada mensagem durante a conversa. TMA (Tempo Médio de Atendimento): quanto o agente fica com o cliente, do início ao fim.',
      pitch: 'Dá pra defender o contrato com número, não com promessa: TME, TMR, TMA e CSAT ficam no painel.',
      tags: ['tme', 'tmr', 'tma', 'kpi', 'indicadores', 'métricas', 'tempo de resposta', 'sla', 'painel', 'dashboard'],
      links: [{ href: '#sec-painel', label: 'Ver no Acervo' }]
    },
    {
      cat: 'metricas',
      title: 'Relatórios nativos (extrato de conversas)',
      body: 'Seis relatórios nativos: Extrato Receptivos, Extrato Ativos, Receptivos por Canal, Receptivos por Departamento, Ativos por Template e Ativos por Canal.',
      tags: ['relatório', 'extrato', 'consumo', 'receptivo', 'ativo', 'template', 'canal', 'departamento'],
      links: [{ href: '#sec-painel', label: 'Ver no Acervo' }]
    },
    {
      cat: 'metricas',
      title: 'Estimador de oportunidade (calculadora)',
      body: 'Para usar ao vivo na call: conversas de venda por mês × % perdida por fricção × ticket médio. Considera metade da fricção como recuperável. É estimativa ilustrativa, não promessa de resultado; valide as premissas com o cliente. Para proposta e ROI completos, use o Gerador de Proposta do HUB.',
      tags: ['calculadora', 'roi', 'simulador', 'receita', 'ticket médio', 'oportunidade', 'business case'],
      links: [{ href: '#sec-calculadora', label: 'Abrir calculadora' }, { href: '../proposta/index.html', label: 'Gerador de Proposta' }]
    },

    /* ---------------- IMPLANTAÇÃO ---------------- */
    {
      cat: 'implantacao',
      title: 'Quanto tempo leva a implantação? (até 30 dias)',
      body: 'Cronograma oficial, do kick-off ao Go Live em até 30 dias: 1) Kick-off (dias 1–3 úteis): escopo, papéis, metas, cronograma. 2) Reunião de Fluxos (dias 4–6): revisar desenho e ajustes. 3) Reunião de IA (dias 7–8): testes de validação e revisão da base de conhecimento. 4) Suri Shop (até dia 10): integrar e configurar. 5) Treinamento e Conexão (até dia 18): uso da plataforma, treino de operadores e conexão oficial do número. 6) Go Live (até 30 dias): treinamento gerencial, campanhas e relatórios, formalização.',
      pitch: 'Do kick-off ao Go Live são até 30 dias, com etapas e responsáveis já definidos.',
      tags: ['implantação', 'onboarding', 'prazo', 'cronograma', 'go live', 'kick-off', 'setup', 'quanto tempo', 'trabalho para implementar'],
      links: [{ href: '#sec-playbook', label: 'Ver cronograma' }]
    },

    /* ---------------- MATERIAIS ---------------- */
    {
      cat: 'materiais',
      title: 'Apresentação Suri Shop Serviços (atender mais e melhor)',
      body: 'Deck com foco em atendimento: framework Centralizar → Atender → Metrificar → Escalar, prova social (Pague Menos, Porsche, Sicoob, Sebrae) e cronograma de implantação em até 30 dias.',
      tags: ['apresentação', 'deck', 'slides', 'pitch deck', 'serviços', 'atendimento', 'ppt'],
      links: [{ href: 'https://docs.google.com/presentation/d/1cwuujgD_vv9nz-P-mSWnQAmvHUnhgJqhKmkLXZtUlo0/edit?usp=sharing', label: 'Abrir apresentação' }, { href: '#sec-apresentacoes', label: 'Ver no Acervo' }]
    },
    {
      cat: 'materiais',
      title: 'Apresentação Suri Shop (vender no WhatsApp)',
      body: 'Deck institucional: números da Suri, parceria Select da Meta e a ponte oficial com o ecossistema RD Station. O link de acesso ainda está sendo confirmado.',
      tags: ['apresentação', 'deck', 'institucional', 'commerce', 'slides'],
      links: [{ href: '#sec-apresentacoes', label: 'Ver no Acervo' }]
    },
    {
      cat: 'materiais',
      title: 'Demo interativa · Suri Shop Serviços',
      body: 'Demo guiada do atendimento completo: fila organizada, Suri Assistant respondendo com base de conhecimento própria e painel de métricas. O lead navega sozinho; mande o link na conversa ou no follow-up.',
      tags: ['demo', 'demonstração', 'tour', 'getdemo', 'interativa', 'link para lead'],
      links: [{ href: 'https://app.getdemo.com.br/d/demogeralsuri', label: 'Abrir demo' }]
    },
    {
      cat: 'materiais',
      title: 'Demo interativa · Suri Shop Commerce',
      body: 'Demo guiada da loja dentro do WhatsApp: catálogo, cupom validado na jornada e fechamento do pedido sem sair da conversa.',
      tags: ['demo', 'demonstração', 'loja', 'commerce', 'getdemo', 'interativa'],
      links: [{ href: 'https://app.getdemo.com.br/d/overviewsurishop1', label: 'Abrir demo' }]
    },
    {
      cat: 'materiais',
      title: 'Central de Ajuda Suri',
      body: 'Documentação oficial da plataforma (Habilidades, Campanhas e demais módulos) mantida pela Suri.',
      tags: ['ajuda', 'documentação', 'gitbook', 'help center', 'suporte', 'manual'],
      links: [{ href: 'https://sejasuri.gitbook.io/centraldeajuda/habilidades', label: 'Abrir Central de Ajuda' }]
    },

    /* ---------------- OBJEÇÕES ---------------- */
    {
      cat: 'objecoes',
      title: '“Já uso o WhatsApp Business normal, pra que preciso disso?”',
      body: 'O WhatsApp Business resolve mensagem individual. A Suri Shop resolve operação: fila entre vários atendentes, IA com base de conhecimento própria, catálogo com preço sempre certo, pagamento e logística integrados e relatório para provar resultado.',
      pitch: 'É a diferença entre “ter WhatsApp” e “ter uma operação de vendas dentro do WhatsApp”.',
      tags: ['whatsapp business', 'app', 'gratuito', 'concorrente', 'objeção', 'já tenho'],
      links: [{ href: '#sec-playbook', label: 'Ver no Acervo' }]
    },
    {
      cat: 'objecoes',
      title: '“Minha equipe já dá conta manualmente.”',
      body: 'Pergunte pelo tempo médio de resposta e pela taxa de erro de preço hoje. Sem Distribuição de Atendimento e Encerramento Automático, a fila trava e ninguém enxerga até o cliente reclamar. É esforço manual disfarçado de “está dando conta”.',
      tags: ['manual', 'equipe', 'time', 'não preciso', 'objeção'],
      links: [{ href: '#sec-playbook', label: 'Ver no Acervo' }]
    },
    {
      cat: 'objecoes',
      title: '“E o preço, quanto custa?” (conversa com RD)',
      body: 'Na conversa de indicação pela RD, não estime valor: condição comercial é do time de parcerias Suri. Mapeie volume de conversas e ticket médio (use a calculadora) e leve a definição de preço para o próximo passo. No time Suri, use o Gerador de Proposta.',
      tags: ['preço', 'quanto custa', 'valor', 'plano', 'custo', 'investimento', 'objeção', 'caro'],
      links: [{ href: '#sec-playbook', label: 'Ver no Acervo' }, { href: '../proposta/index.html', label: 'Gerador de Proposta' }]
    },
    {
      cat: 'objecoes',
      title: '“Dá trabalho migrar ou configurar?”',
      body: 'A configuração das Habilidades é guiada: horários, feriados, distribuição e pesquisa de satisfação se ativam em poucos passos. A Suri Assistant sobe com base de conhecimento em PDF, DOC ou site, sem time técnico dedicado. A implantação completa vai até o Go Live em até 30 dias.',
      tags: ['migração', 'trabalho', 'difícil', 'complexo', 'implementação', 'objeção'],
      links: [{ href: '#sec-playbook', label: 'Ver no Acervo' }]
    },
    {
      cat: 'objecoes',
      title: '“A IA pode falar besteira ou prometer algo errado?”',
      body: 'Não, por desenho: a boa prática instrui a IA a nunca informar preço e sempre direcionar ao catálogo oficial, e a responder só com a base de conhecimento. É o que dá segurança para usar IA generativa numa conversa de venda sem risco de marca.',
      tags: ['ia', 'erro', 'besteira', 'alucinação', 'risco', 'objeção'],
      links: [{ href: '#sec-playbook', label: 'Ver no Acervo' }]
    },
    {
      cat: 'objecoes',
      title: 'Matriz completa: 11 objeções da nova cobrança da Meta',
      body: 'Objeções reais de clientes sobre a cobrança por mensagem: cliente responde aos poucos, susto com o volume, bot também é cobrado, “toda resposta é cobrada”, receptivo × emissivo, reeducar o cliente, pedido de relatório, “ninguém vai comprar mais”, “vou perder o controle”, plataformas não oficiais e “IA vai ficar cara”, cada uma com argumento pronto.',
      tags: ['meta', 'objeções', 'cobrança', 'matriz', 'quebra de objeções', 'não oficial', 'controle'],
      links: [{ href: '../meta/quebra-objecoes.html', label: 'Abrir matriz de objeções' }]
    },

    /* ---------------- PRECIFICAÇÃO META ---------------- */
    {
      cat: 'meta',
      title: 'Nova cobrança da Meta: o que muda e quando',
      body: 'A Meta publica o preço oficial em 01/09/2026 e a cobrança de mensagens de Serviço (e Utilidade dentro da janela de 24h), hoje gratuitas, começa em 01/10/2026. A cobrança é pelo envio da empresa para o cliente; o que o cliente manda não é cobrado. Mensagens do chatbot também contam como mensagem de serviço. Valores de referência (sinalização do Webinar F5, a confirmar): Serviço ~R$ 0,04; Utilidade R$ 0,04; Marketing R$ 0,36; Webchat R$ 0,00.',
      pitch: 'O que o cliente te manda não é cobrado, só o que sua empresa envia. O foco de economia é quantas vezes você precisa mandar mensagem.',
      tags: ['meta', 'cobrança', 'precificação', 'preço por mensagem', 'serviço', 'utilidade', 'marketing', 'janela 24h', 'outubro', 'setembro', 'tabela'],
      links: [{ href: '../meta/index.html', label: 'Nova precificação da Meta' }]
    },
    {
      cat: 'meta',
      title: 'Os 5 Movimentos do plano Suri Shop',
      body: '1) Plano único e simples: o cliente escolhe quantos atende por mês; mensagens Meta saem do plano e são cobradas pelo consumo real. 2) Preço da Meta com margem zero, faturado no mês seguinte. 3) Teto de gasto: o cliente define quanto investir em mensagens Meta por mês e, ao atingir 100%, os envios pausam sozinhos. 4) Agentes de IA inclusos (Service e Commerce Agent). 5) Canais Integrados: a conversa migra para o Webchat (sem custo Meta) nas etapas que mais consomem mensagens e volta ao WhatsApp com contexto.',
      pitch: 'Plano simples, preço da Meta sem margem, teto de gasto e IA inclusa: zero surpresa na fatura.',
      tags: ['5 movimentos', 'plano', 'teto de gasto', 'margem zero', 'webchat', 'canais integrados', 'previsibilidade', 'fatura'],
      links: [{ href: '../meta/quebra-objecoes.html', label: 'Ver resumo dos Movimentos' }]
    },
    {
      cat: 'meta',
      title: 'As 5 estratégias de venda no novo modelo',
      body: 'Recomende, não transforme o WhatsApp em prateleira (curadoria em vez de catálogo). Preserve contexto (o cliente não repete informação). Use IA para chegar mais rápido à venda, não para responder mais. Encurte o caminho entre “quero” e “comprei”. Bônus: a eficiência começa antes da conversa; anúncios Click-to-WhatsApp aproveitam a janela gratuita de 72h.',
      tags: ['estratégias', 'curadoria', 'contexto', 'jornada', 'click to whatsapp', '72h'],
      links: [{ href: '../meta/quebra-objecoes.html', label: 'Ver estratégias' }]
    },

    /* ---------------- DESCOBERTA ---------------- */
    {
      cat: 'descoberta',
      title: 'Perguntas de descoberta para a primeira conversa',
      body: 'Q1: Quantas conversas de venda chegam por WhatsApp por mês, e quem responde? Q2: Existe fila, ou o primeiro atendente livre puxa o cliente? Q3: Como vocês sabem se um preço foi passado errado? Q4: O que acontece quando chega mensagem fora do horário? Q5: Vocês medem tempo de resposta ou satisfação do atendimento?',
      tags: ['descoberta', 'perguntas', 'qualificação', 'discovery', 'diagnóstico', 'spin', 'bant', 'primeira call'],
      links: [{ href: '#sec-playbook', label: 'Ver no Acervo' }, { href: '../guias/index.html', label: 'Guias de call' }]
    },
    {
      cat: 'descoberta',
      title: 'Para quem vender cada proposta (perfil do cliente)',
      body: 'Cliente que quer vender no WhatsApp → Apresentação Suri Shop e demo Suri Shop Commerce. Cliente que quer atender mais e melhor → Apresentação Suri Shop Serviços e demo Suri Shop Serviços. Escolha conforme a dor: vender mais ou atender melhor.',
      tags: ['perfil', 'icp', 'segmento', 'dor', 'qual apresentação', 'qual demo'],
      links: [{ href: '#sec-apresentacoes', label: 'Apresentações' }, { href: '#sec-demos', label: 'Demos' }]
    }
  ];

  w.ACERVO_CATS = CATS;
  w.ACERVO_KB = KB;
})(window);
