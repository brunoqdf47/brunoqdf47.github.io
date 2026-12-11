/* Bruno Queiroz — Professional Portfolio v2.0
   Core bilingual content. Edit factual data here (single source of truth).
   L(pt, en) => { pt, en } */
(function () {
  'use strict';
  var L = function (pt, en) { return { pt: pt, en: en }; };

  var PF = window.PF = window.PF || {};
  PF.L = L;

  /* ------------------------------------------------------------------ UI */
  PF.ui = {
    skip: L('Ir para o conteúdo', 'Skip to content'),
    nav: {
      home: L('Início', 'Home'),
      journey: L('Trajetória', 'Journey'),
      expertise: L('Áreas de atuação', 'Expertise'),
      cases: L('Cases', 'Cases'),
      lab: L('Laboratório', 'Lab'),
      method: L('Metodologia', 'Method'),
      creds: L('Formação', 'Credentials'),
      contact: L('Contato', 'Contact')
    },
    menu: L('Menu', 'Menu'),
    menuClose: L('Fechar menu', 'Close menu'),
    cv: L('Currículo (PDF)', 'CV (PDF)'),
    langLabel: L('Idioma', 'Language'),
    close: L('Fechar', 'Close'),
    closeWindow: L('Fechar janela', 'Close window'),
    back: L('Voltar', 'Back'),
    expand: L('Expandir detalhes', 'Expand details'),
    collapse: L('Recolher', 'Collapse'),
    more: L('Ver mais', 'See more'),
    hero: {
      eyebrow: 'Beyond Technology',
      role: 'Business Analysis | Enterprise IT | Digital Transformation | AI & Automation',
      subtitle: L('Conectando negócios, pessoas e tecnologia para gerar transformação com propósito e resultados.',
        'Connecting business, people and technology to deliver meaningful transformation.'),
      intro: L('A tecnologia gera seu maior valor quando conecta necessidades de negócio, pessoas, processos e decisões estratégicas. Minha trajetória passa por operações de TI, liderança de equipes, aplicações corporativas e de engenharia e transformação digital global — hoje aplicada à inteligência artificial e à automação inteligente.',
        'Technology creates its greatest value when it connects business needs, people, processes and strategic decisions. My career spans IT operations, team leadership, enterprise and engineering applications and global digital transformation — today applied to artificial intelligence and intelligent automation.'),
      nowL: L('Atualmente:', 'Currently:'),
      now: L('AI & RPA Specialist · Global AI Innovation Hub, KHS Group', 'AI & RPA Specialist · Global AI Innovation Hub, KHS Group'),
      readMore: L('Ler a apresentação completa', 'Read the full introduction'),
      ctaJourney: L('Explorar a trajetória', 'Explore my journey'),
      ctaCases: L('Ver biblioteca de cases', 'Browse the case library'),
      ctaContact: L('Entrar em contato', 'Get in touch'),
      aboutTitle: L('Apresentação', 'Introduction'),
      about: [
        L('A tecnologia gera seu maior valor quando conecta necessidades de negócio, pessoas, processos e decisões estratégicas.',
          'Technology creates its greatest value when it connects business needs, people, processes and strategic decisions.'),
        L('Ao longo da minha carreira, atuei em operações de TI, liderança de equipes, aplicações corporativas, ambientes de engenharia e iniciativas globais de transformação digital, desenvolvendo uma visão multidisciplinar sobre como a tecnologia contribui para o desempenho das organizações.',
          'Throughout my career, I have worked across IT operations, team leadership, enterprise applications, engineering environments and global digital transformation initiatives, developing a multidisciplinary perspective on how technology supports business performance.'),
        L('Minha experiência combina profundidade técnica com análise de negócios, relacionamento com stakeholders, desenho de soluções, governança e entrega. Atualmente, aplico essa trajetória à inteligência artificial, automação inteligente e transformação empresarial, com foco não apenas no que a tecnologia é capaz de fazer, mas em quais problemas realmente precisam ser resolvidos e como as soluções podem gerar valor sustentável.',
          'My experience combines technical depth with business analysis, stakeholder engagement, solution design, governance and delivery. Today, I apply this background to artificial intelligence, intelligent automation and enterprise transformation, focusing not only on what technology can do, but on what problems are worth solving and how solutions can deliver sustainable value.'),
        L('Este portfólio reúne experiências profissionais selecionadas, metodologias e demonstrações interativas que ilustram minha abordagem diante de desafios complexos de negócio e tecnologia — desde a descoberta e tomada de decisão até a implementação, governança e avaliação de resultados.',
          'This portfolio brings together selected professional experiences, methodologies and interactive demonstrations that illustrate how I approach complex business and technology challenges — from discovery and decision-making to implementation, governance and measurable outcomes.')
      ]
    },
    stats: [
      { v: '18+', l: L('anos em TI', 'years in IT'), n: L('Carreira em TI desde o fim dos anos 2000. Ver trajetória.', 'IT career since the late 2000s. See journey.') },
      { v: '13+', l: L('anos em multinacionais', 'years in multinational environments'), n: L('Desde 2013, em organizações globais de engenharia e indústria.', 'Since 2013, in global engineering and industrial organisations.') },
      { v: '6+', l: L('anos liderando equipes', 'years leading teams'), n: L('Liderança de equipes de TI e coordenação de prioridades (Fluor).', 'Leading IT teams and coordinating priorities (Fluor).') },
      { v: '5', l: L('países com entregas', 'countries with delivery'), n: L('Brasil, Chile, Colômbia, Argentina e Alemanha.', 'Brazil, Chile, Colombia, Argentina and Germany.') }
    ],
    statsBasis: L('Como esses números são contados', 'How these numbers are counted'),
    diff: {
      title: L('Em 30 segundos', 'In 30 seconds'),
      items: [
        { h: L('Negócio antes da ferramenta', 'Business before tool'), p: L('Começo pelo problema e pela linha de base; só depois escolho a tecnologia — às vezes IA, às vezes Excel.', 'I start with the problem and the baseline, then choose the technology — sometimes AI, sometimes Excel.') },
        { h: L('Liderança e escala internacional', 'Leadership at international scale'), p: L('Mais de seis anos liderando equipes de TI e entregas em cinco países, em multinacionais industriais.', 'Over six years leading IT teams and delivering across five countries in industrial multinationals.') },
        { h: L('Entrega governada e mensurável', 'Governed, measurable delivery'), p: L('Intake, priorização, controles de segurança e indicadores; IA sempre com responsável humano.', 'Intake, prioritisation, security controls and indicators; AI always with an accountable human.') }
      ]
    },
    paths: {
      title: L('Procurando uma evidência específica?', 'Looking for a specific kind of evidence?'),
      hint: L('Escolha um interesse e a biblioteca de cases é filtrada para você.', 'Pick an interest and the case library filters itself for you.'),
      items: [
        { k: 'lead', l: L('Gestão e liderança', 'Management & leadership') },
        { k: 'ba', l: L('Análise de negócios', 'Business analysis') },
        { k: 'auto', l: L('Automação e arquitetura', 'Automation & architecture') },
        { k: 'ai', l: L('IA e transformação digital', 'AI & digital transformation') }
      ]
    },
    sections: {
      journey: { t: L('Trajetória profissional', 'Professional journey'), s: L('Uma evolução em etapas — de operações e infraestrutura à análise de negócios e IA. Abra cada etapa para ver escopo, contexto e evidências.', 'A step-by-step evolution — from operations and infrastructure to business analysis and AI. Open each stage for scope, context and evidence.') },
      expertise: { t: L('Áreas de atuação', 'Professional expertise'), s: L('Seis pilares, cada um ligado a experiências e cases que o comprovam.', 'Six pillars, each linked to the experiences and cases that support it.') },
      cases: { t: L('Biblioteca de cases', 'Case library'), s: L('Cases selecionados por relevância e diversidade de evidências. Cada um pode ser lido em três profundidades: card, case completo e aprofundamento técnico.', 'Cases selected for relevance and diversity of evidence. Each can be read at three depths: card, full case and technical deep dive.') },
      lab: { t: L('Laboratório interativo', 'Interactive lab'), s: L('Simulações que respondem às suas entradas. Todas rodam no navegador, com dados fictícios e lógica explícita.', 'Simulations that respond to your inputs. All run in the browser, with fictional data and explicit logic.') },
      method: { t: L('Metodologia e valor de negócio', 'Methodology & business value'), s: L('Como abordo uma transformação — e por que nem todo problema pede o mesmo caminho.', 'How I approach a transformation — and why not every problem calls for the same path.') },
      creds: { t: L('Formação e qualificações', 'Education & credentials'), s: L('Cada item indica seu status real: certificação, curso, trilha, preparatório ou em andamento.', 'Each item shows its real status: certification, course, learning path, preparatory training or in progress.') },
      contact: { t: L('Contato', 'Contact'), s: L('Vamos conversar sobre como conectar negócio, pessoas e tecnologia.', 'Let’s talk about connecting business, people and technology.') }
    },
    footer: {
      a: L('Projeto pessoal independente. Não é afiliado a nem endossado por nenhum empregador ou empresa citada.', 'Independent personal project. Not affiliated with or endorsed by any employer or company mentioned.'),
      b: L('Informações corporativas foram anonimizadas. Demonstrações usam dados sintéticos e lógica simulada, identificados em cada uma.', 'Corporate information has been anonymised. Demonstrations use synthetic data and simulated logic, identified in each one.'),
      v: 'Bruno Queiroz — Professional Portfolio v2.0'
    }
  };

  /* ------------------------------------------------------------- Journey */
  PF.stages = [
    { id: 1, t: L('Fundamentos técnicos', 'Technical foundations') },
    { id: 2, t: L('Operações e infraestrutura', 'Operations & infrastructure') },
    { id: 3, t: L('Liderança e coordenação de equipes', 'Team leadership & coordination') },
    { id: 4, t: L('Ambientes corporativos e internacionais', 'Corporate & international environments') },
    { id: 5, t: L('Aplicações empresariais e de engenharia', 'Enterprise & engineering applications') },
    { id: 6, t: L('Análise de negócios, IA e transformação digital', 'Business analysis, AI & digital transformation') }
  ];

  PF.journeyUI = {
    arc: L('Arco da carreira', 'Career arc'),
    order: L('Ordem', 'Order'),
    recent: L('Mais recente primeiro', 'Most recent first'),
    chrono: L('Cronológica', 'Chronological'),
    fields: {
      resp: L('Responsabilidades', 'Responsibilities'),
      ctx: L('Contexto organizacional', 'Organisational context'),
      geo: L('Abrangência geográfica', 'Geographic scope'),
      stake: L('Stakeholders', 'Stakeholders'),
      proj: L('Projetos relevantes', 'Relevant projects'),
      contrib: L('Contribuições individuais', 'Individual contributions'),
      results: L('Resultados comprováveis', 'Verifiable results'),
      tech: L('Tecnologias e ambientes', 'Technologies & environments')
    },
    noResults: L('Resultados quantificados não são divulgados nesta versão.', 'Quantified results are not published in this version.'),
    seeCase: L('Ver case relacionado', 'See related case'),
    stageWord: L('Etapa', 'Stage'),
    mapTitle: L('Experiência internacional', 'International experience'),
    mapSub: L('Conexões a partir do Brasil. Selecione um ponto ou um país da lista.', 'Connections from Brazil. Select a point or a country from the list.'),
    mapNote: L('Trabalhar com equipes internacionais não implica presença física: o mapa distingue onde vivi, onde entreguei e onde houve engajamento profissional.', 'Working with international teams does not imply physical presence: the map distinguishes where I lived, where I delivered and where there was professional engagement.'),
    kinds: {
      home: L('Base', 'Home base'),
      delivered: L('Entrega / projeto', 'Delivery / project'),
      engage: L('Engajamento profissional', 'Professional engagement'),
      lived: L('Morei', 'Lived')
    }
  };

  PF.journey = [
    {
      id: 'j1', stages: [1],
      org: L('Fundamentos', 'Foundations'),
      period: L('Até 2012', 'Up to 2012'),
      role: L('Início da carreira em TI · Sistemas de Informação · Austrália', 'IT career start · Information Systems · Australia'),
      scope: L('Base técnica e formação acadêmica, com um período de vivência internacional na Austrália (2011–2012).', 'Technical base and academic education, with a period of living abroad in Australia (2011–2012).'),
      skills: [L('Fundamentos de TI', 'IT fundamentals'), L('Sistemas de Informação', 'Information Systems'), L('Inglês em contexto internacional', 'English in an international context')],
      geo: L('Brasil; Austrália (2011–2012)', 'Brazil; Australia (2011–2012)'),
      ctxText: L('Graduação em Sistemas de Informação (Mackenzie, 2012) e experiência de vida no exterior, que moldou a comunicação em ambientes multiculturais.', 'Information Systems degree (Mackenzie, 2012) and a period living abroad, which shaped communication in multicultural environments.')
    },
    {
      id: 'j2', stages: [2, 3], link: 'case-07',
      org: 'Fluor Corporation',
      period: L('Fev/2013 – Out/2020', 'Feb 2013 – Oct 2020'),
      role: L('Coordenador de TI — Infraestrutura e Gestão de Projetos', 'IT Coordinator — Infrastructure & Project Management'),
      scope: L('Mais de seis anos liderando equipes de TI, coordenando prioridades com as áreas de negócio e conduzindo projetos de infraestrutura e digitalização, com interlocução global.', 'More than six years leading IT teams, coordinating priorities with business areas and running infrastructure and digitalisation projects, with global liaison.'),
      skills: [L('Liderança de equipes', 'Team leadership'), L('Fornecedores e contratos', 'Suppliers & contracts'), L('CAPEX/OPEX', 'CAPEX/OPEX'), L('Segurança da informação', 'Information security'), L('Gestão de projetos', 'Project management')],
      resp: [
        L('Liderar equipes de TI e coordenar atividades e prioridades junto às áreas de negócio', 'Lead IT teams and coordinate activities and priorities with business areas'),
        L('Gerir fornecedores e contratos, com orçamento de CAPEX e OPEX', 'Manage suppliers and contracts, including CAPEX and OPEX budgets'),
        L('Aplicar práticas de segurança da informação ao ambiente de TI', 'Apply information security practices to the IT environment'),
        L('Conduzir projetos de infraestrutura e digitalização', 'Run infrastructure and digitalisation projects'),
        L('Atuar como interlocutor entre a TI local e as equipes globais', 'Act as the liaison between local IT and global teams')
      ],
      ctx: L('Multinacional global de engenharia e construção; operação de TI com interface constante com projetos e usuários de engenharia.', 'Global engineering and construction multinational; an IT operation with constant interface with engineering projects and users.'),
      geo: L('Brasil e Chile', 'Brazil and Chile'),
      stake: L('Áreas de negócio e projetos, fornecedores, TI global', 'Business areas and projects, suppliers, global IT'),
      proj: [L('Renovação de data center em Santiago, Chile', 'Data-centre refresh in Santiago, Chile'), L('Projetos de infraestrutura e digitalização', 'Infrastructure and digitalisation projects')]
    },
    {
      id: 'j3', stages: [4],
      org: 'Sovos Compliance',
      period: L('Mai/2021 – 2022', 'May 2021 – 2022'),
      role: L('LATAM IT Specialist', 'LATAM IT Specialist'),
      scope: L('Especialista de TI com escopo América Latina, em ambiente multinacional e híbrido.', 'IT specialist with a Latin America scope, in a hybrid multinational environment.'),
      skills: [L('Operações de TI LATAM', 'LATAM IT operations'), L('Ambiente multinacional', 'Multinational environment'), L('Comunicação em inglês e espanhol', 'English and Spanish communication')],
      resp: [L('Suporte e operações de TI para a região América Latina', 'IT support and operations for the Latin America region')],
      geo: L('Brasil (híbrido), escopo LATAM', 'Brazil (hybrid), LATAM scope')
    },
    {
      id: 'j4', stages: [4], khs: 1,
      org: 'KHS Group',
      period: L('2022 – Set/2023', '2022 – Sep 2023'),
      role: L('Infrastructure IT Analyst — LATAM', 'Infrastructure IT Analyst — LATAM'),
      scope: L('Programas de infraestrutura na América Latina, governança de fornecedores, controle de orçamento e implantações presenciais em vários países.', 'Latin America infrastructure programmes, vendor governance, budget control and on-site rollouts across several countries.'),
      skills: [L('Programas de infraestrutura', 'Infrastructure programmes'), L('Governança de fornecedores', 'Vendor governance'), L('Controle de orçamento', 'Budget control'), L('Implantações LATAM', 'LATAM rollouts')],
      resp: [
        L('Conduzir programas de infraestrutura de TI nas operações LATAM', 'Run IT infrastructure programmes across LATAM operations'),
        L('Governar fornecedores e controlar orçamento', 'Govern vendors and control budget'),
        L('Participar de implantações em Argentina, Brasil, Chile e Colômbia', 'Take part in rollouts in Argentina, Brazil, Chile and Colombia')
      ],
      ctx: L('Multinacional industrial alemã; operações regionais conectadas ao TI global.', 'German industrial multinational; regional operations connected to global IT.'),
      geo: L('Brasil, Argentina, Chile e Colômbia', 'Brazil, Argentina, Chile and Colombia'),
      stake: L('Gestores locais, fornecedores, TI global', 'Local managers, suppliers, global IT')
    },
    {
      id: 'j5', stages: [5], khs: 2, link: 'case-06',
      org: 'KHS Group',
      period: L('Set/2023 – Out/2025', 'Sep 2023 – Oct 2025'),
      role: L('Engineering Application Specialist (nível global)', 'Engineering Application Specialist (global level)'),
      scope: L('Suporte, implantação e otimização de custos de licenciamento de aplicações de engenharia em nível global, com automação de fluxos de engenharia.', 'Global support, deployment and licence cost optimisation for engineering applications, with automation of engineering workflows.'),
      skills: [L('PTC Windchill', 'PTC Windchill'), L('Licenciamento', 'Licensing'), L('Gestão de acessos', 'Access management'), L('Aplicações de engenharia', 'Engineering applications'), L('RPA em fluxos de engenharia', 'RPA for engineering workflows')],
      resp: [
        L('Suporte global e implantação de aplicações de engenharia (Windchill, Creo, AutoCAD)', 'Global support and deployment of engineering applications (Windchill, Creo, AutoCAD)'),
        L('Gestão de acessos, permissões e validação de solicitações', 'Access and permission management and request validation'),
        L('Otimização de custos de licenciamento', 'Licence cost optimisation'),
        L('Aplicação de RPA a fluxos de engenharia', 'Application of RPA to engineering workflows')
      ],
      ctx: L('Aplicações que sustentam a produtividade das equipes de engenharia em escala global.', 'Applications that sustain the productivity of engineering teams at global scale.'),
      geo: L('Atuação global a partir do Brasil; treinamentos presenciais em Dortmund e Bad Kreuznach (Alemanha)', 'Global role from Brazil; on-site training in Dortmund and Bad Kreuznach (Germany)'),
      stake: L('Engenharia, TI global, fornecedores de software', 'Engineering, global IT, software vendors'),
      proj: [L('Otimização de licenciamento de aplicações de engenharia', 'Licence optimisation for engineering applications')]
    },
    {
      id: 'j6', stages: [6], khs: 3, link: 'case-03', current: true,
      org: 'KHS Group',
      period: L('Out/2025 – Atual', 'Oct 2025 – Present'),
      role: L('AI & RPA Specialist — Global AI Innovation Hub (atuando como Business Process Analyst)', 'AI & RPA Specialist — Global AI Innovation Hub (acting as Business Process Analyst)'),
      scope: L('Descoberta de processos, estruturação de uma função de inovação e adoção e governança de IA, em uma iniciativa que conecta cinco países.', 'Process discovery, set-up of an innovation function and AI adoption and governance, in an initiative connecting five countries.'),
      skills: [L('Descoberta de processos', 'Process discovery'), L('Habilitação de IA', 'AI enablement'), L('SAP S/4HANA', 'SAP S/4HANA'), L('UiPath', 'UiPath'), L('Gestão de stakeholders', 'Stakeholder management')],
      resp: [
        L('Descoberta de processos e identificação de oportunidades de automação com alto retorno', 'Process discovery and identification of high-return automation opportunities'),
        L('Estruturação do modelo de intake, priorização e governança do portfólio de automações', 'Structuring the intake, prioritisation and governance model for the automation portfolio'),
        L('Adoção e governança de IA (Microsoft Copilot; referências ISO 27001, GDPR/LGPD)', 'AI adoption and governance (Microsoft Copilot; ISO 27001, GDPR/LGPD references)')
      ],
      ctx: L('Hub global de inovação em IA de uma multinacional industrial, trabalhando com áreas de negócio como Finanças, Compras e Controladoria.', 'Global AI innovation hub of an industrial multinational, working with business areas such as Finance, Purchasing and Controlling.'),
      geo: L('Brasil, com atuação remota para equipes na Alemanha; iniciativa em cinco países', 'Brazil, working remotely with teams in Germany; initiative across five countries'),
      stake: L('Líderes e usuários de negócio, TI global, gestão do Hub', 'Business leaders and users, global IT, Hub management'),
      proj: [L('Pipeline de intake e priorização de demandas (Case 01)', 'Demand intake and prioritisation pipeline (Case 01)'), L('Governança e acompanhamento do portfólio de automações (Case 03)', 'Governance and tracking of the automation portfolio (Case 03)'), L('Automações UiPath com SAP (Case 05)', 'UiPath automations with SAP (Case 05)')]
    }
  ];

  PF.geo = [
    { id: 'br', n: L('Brasil', 'Brazil'), c: 'São Paulo', lat: -23.55, lon: -46.63, kind: 'home', y: '2013 – ', d: L('Base de atuação: Fluor, Sovos, KHS (operações LATAM e papéis globais).', 'Home base: Fluor, Sovos, KHS (LATAM operations and global roles).') },
    { id: 'cl', n: L('Chile', 'Chile'), c: 'Santiago', lat: -33.45, lon: -70.67, kind: 'delivered', y: '2017, 2023', d: L('2017: renovação de data center em Santiago (Fluor). 2023: implantação de infraestrutura LATAM (KHS).', '2017: data-centre refresh in Santiago (Fluor). 2023: LATAM infrastructure rollout (KHS).') },
    { id: 'co', n: L('Colômbia', 'Colombia'), c: 'Bogotá', lat: 4.71, lon: -74.07, kind: 'delivered', y: '2022, 2023', d: L('Implantações de infraestrutura LATAM (KHS).', 'LATAM infrastructure rollouts (KHS).') },
    { id: 'ar', n: L('Argentina', 'Argentina'), c: 'Buenos Aires', lat: -34.6, lon: -58.38, kind: 'delivered', y: '2023', d: L('Implantação de infraestrutura LATAM (KHS).', 'LATAM infrastructure rollout (KHS).') },
    { id: 'de', n: L('Alemanha', 'Germany'), c: 'Dortmund · Bad Kreuznach', lat: 50.1, lon: 8.1, kind: 'delivered', y: '2024', d: L('Treinamentos presenciais em Dortmund e Bad Kreuznach; trabalho cotidiano com equipes globais sediadas na Alemanha.', 'On-site training in Dortmund and Bad Kreuznach; day-to-day work with global teams based in Germany.') },
    { id: 'it', n: L('Itália', 'Italy'), c: 'Italy', lat: 42.0, lon: 12.5, kind: 'engage', y: '2024', d: L('Engajamento profissional com equipes internacionais.', 'Professional engagement with international teams.') },
    { id: 'nl', n: L('Países Baixos', 'Netherlands'), c: 'Netherlands', lat: 52.3, lon: 4.9, kind: 'engage', y: '2024', d: L('Engajamento profissional com equipes internacionais.', 'Professional engagement with international teams.') },
    { id: 'au', n: L('Austrália', 'Australia'), c: 'Australia', lat: -25.5, lon: 134, kind: 'lived', y: '2011–2012', d: L('Período morando no exterior, em formação pessoal e profissional.', 'Period living abroad, in personal and professional development.') }
  ];

  /* ------------------------------------------------------------ Expertise */
  PF.pillarUI = {
    approach: L('Minha abordagem', 'My approach'),
    skills: L('Competências', 'Capabilities'),
    examples: L('Aplicações concretas', 'Concrete applications'),
    evidence: L('Evidências', 'Evidence'),
    dev: L('Em desenvolvimento', 'In development'),
    toggle: L('Abrir pilar', 'Open pillar')
  };

  PF.pillars = [
    {
      id: 'p1', n: L('Business Analysis & IT Business Partnership', 'Business Analysis & IT Business Partnership'),
      approach: L('Começo pelo problema de negócio, não pela ferramenta: entendo o processo, estabeleço a linha de base e traduzo necessidades em requisitos que a área técnica consegue construir e o dono do processo consegue validar.',
        'I start with the business problem, not the tool: understand the process, set the baseline and translate needs into requirements that technical teams can build and process owners can validate.'),
      skills: [L('Business discovery', 'Business discovery'), L('Engenharia de requisitos', 'Requirements engineering'), L('Gestão de stakeholders', 'Stakeholder management'), L('Mapeamento de processos (SIPOC, BPMN, Ishikawa)', 'Process mapping (SIPOC, BPMN, Ishikawa)'), L('Gestão de demanda e priorização', 'Demand management & prioritisation'), L('Viabilidade técnica e econômica', 'Technical and economic feasibility')],
      examples: [L('Intake padronizado de demandas com score de viabilidade de 12 parâmetros', 'Standardised demand intake with a 12-parameter viability score'), L('Descoberta com donos de decisão para revisão de risco de estoque', 'Discovery with decision owners for an inventory-risk review')],
      links: [['case', '01'], ['case', '02'], ['case', '03']]
    },
    {
      id: 'p2', n: L('IT Management & Leadership', 'IT Management & Leadership'),
      approach: L('Liderar é dar clareza sobre prioridades, responsabilidades e dependências — mantendo pessoas, fornecedores e serviços alinhados ao que o negócio precisa.',
        'Leadership is giving clarity on priorities, ownership and dependencies — keeping people, suppliers and services aligned with what the business needs.'),
      skills: [L('Liderança de equipes', 'Team leadership'), L('Coordenação de operações', 'Operations coordination'), L('Fornecedores e contratos', 'Suppliers & contracts'), L('CAPEX e OPEX', 'CAPEX & OPEX'), L('Gestão de prioridades', 'Priority management'), L('Governança operacional', 'Operational governance')],
      examples: [L('Mais de seis anos liderando equipes de TI e coordenando prioridades com as áreas de negócio (Fluor)', 'Over six years leading IT teams and coordinating priorities with business areas (Fluor)'), L('Renovação de data center em Santiago, Chile', 'Data-centre refresh in Santiago, Chile'), L('Governança de fornecedores e orçamento em programas LATAM (KHS)', 'Vendor and budget governance in LATAM programmes (KHS)')],
      links: [['case', '07'], ['journey', 'j2'], ['journey', 'j4']]
    },
    {
      id: 'p3', n: L('Artificial Intelligence & Digital Transformation', 'Artificial Intelligence & Digital Transformation'),
      approach: L('IA é meio, não objetivo: faz sentido quando o problema envolve informação não estruturada ou julgamento, mantendo pessoas no controle e governando a adoção.',
        'AI is a means, not an objective: it makes sense when the problem involves unstructured information or judgement, keeping people in control and governing adoption.'),
      skills: [L('IA aplicada ao negócio', 'Business-applied AI'), L('Análise de viabilidade', 'Feasibility analysis'), L('Microsoft 365 Copilot e Copilot Studio', 'Microsoft 365 Copilot & Copilot Studio'), L('Fluxos assistidos por IA', 'AI-assisted workflows'), L('Human-in-the-loop', 'Human-in-the-loop'), L('Governança e adoção responsável', 'Governance & responsible adoption'), L('Curadoria de bases de conhecimento', 'Knowledge-base curation')],
      examples: [L('Desenho de apoio à decisão com validação humana para risco de estoque', 'Decision-support design with human validation for inventory risk'), L('Protótipos de agentes Copilot para interpretar solicitações recebidas por e-mail', 'Copilot agent prototypes to interpret requests received by e-mail'), L('Adoção e governança de IA no Global AI Innovation Hub', 'AI adoption and governance in the Global AI Innovation Hub')],
      dev: [L('Programa formal de letramento em IA e rede de AI Champions', 'Formal AI literacy programme and AI Champions network')],
      links: [['case', '02'], ['journey', 'j6'], ['lab', 'ai']]
    },
    {
      id: 'p4', n: L('Intelligent Automation & Solution Architecture', 'Intelligent Automation & Solution Architecture'),
      approach: L('Escolho a tecnologia mais simples que resolve o problema e desenho para as restrições que realmente existem — segurança, rastreabilidade e sustentação.',
        'I choose the simplest technology that solves the problem and design for the constraints that really exist — security, traceability and supportability.'),
      skills: [L('UiPath (REFramework, Orchestrator)', 'UiPath (REFramework, Orchestrator)'), L('Power Automate e Power Platform', 'Power Automate & Power Platform'), L('Integrações com SAP', 'SAP integrations'), L('Python e APIs', 'Python & APIs'), L('GitHub', 'GitHub'), L('DLP e desenho orientado à segurança', 'DLP & security-aware design'), L('Arquitetura e governança de automações', 'Automation architecture & governance')],
      examples: [L('Integração Forms → Power Automate → UiPath → GitHub dentro das restrições de DLP', 'Forms → Power Automate → UiPath → GitHub integration within DLP constraints'), L('Quatro automações industriais com SAP, Excel e Outlook', 'Four industrial automations with SAP, Excel and Outlook')],
      links: [['case', '04'], ['case', '05'], ['lab', 'arch']]
    },
    {
      id: 'p5', n: L('Enterprise & Engineering Applications', 'Enterprise & Engineering Applications'),
      approach: L('Aplicações de engenharia são infraestrutura crítica de negócio: disponibilidade, acesso e licenciamento afetam diretamente a produtividade da engenharia.',
        'Engineering applications are business-critical infrastructure: availability, access and licensing directly affect engineering productivity.'),
      skills: [L('PTC Windchill (acessos e permissões)', 'PTC Windchill (access & permissions)'), L('Creo e AutoCAD', 'Creo & AutoCAD'), L('Iniciativas relacionadas a SAP', 'SAP-related initiatives'), L('Gestão de acessos e licenciamento', 'Access & licence management'), L('Infraestrutura de aplicações', 'Application infrastructure'), L('Ambientes corporativos globais', 'Global corporate environments')],
      examples: [L('Suporte global, implantação e otimização de licenças de aplicações de engenharia', 'Global support, deployment and licence optimisation for engineering applications'), L('Treinamentos presenciais em Dortmund e Bad Kreuznach', 'On-site training in Dortmund and Bad Kreuznach')],
      links: [['case', '06'], ['journey', 'j5']]
    },
    {
      id: 'p6', n: L('Business Value & Performance Management', 'Business Value & Performance Management'),
      approach: L('Valor se demonstra com linha de base, indicadores e evidências; estimativas são rotuladas como estimativas, e benefício potencial não é tratado como economia realizada.',
        'Value is shown with baselines, indicators and evidence; estimates are labelled as estimates, and potential benefit is never treated as realised savings.'),
      skills: [L('KPIs e dashboards', 'KPIs & dashboards'), L('ROI e business cases', 'ROI & business cases'), L('Gestão de portfólio', 'Portfolio management'), L('Monitoramento de desempenho', 'Performance monitoring'), L('Capacidade operacional', 'Operational capacity'), L('Lean Six Sigma e melhoria contínua', 'Lean Six Sigma & continuous improvement')],
      examples: [L('Governança de portfólio com gates de maturidade e visão para a gestão', 'Portfolio governance with maturity gates and a management view'), L('Relatório de horas reduzido de cerca de 4 horas para cerca de 5 segundos', 'Hours report reduced from about 4 hours to about 5 seconds')],
      links: [['case', '03'], ['case', '08'], ['lab', 'roi']]
    }
  ];

  /* --------------------------------------------------------- Methodology */
  PF.methodUI = {
    msg: L('O objetivo não é automatizar tudo. É compreender o que gera valor, escolher a abordagem adequada e entregar resultados sustentáveis.', 'The objective is not to automate everything. It is to understand what creates value, choose the right approach and deliver sustainable outcomes.'),
    stepsT: L('Dez movimentos de uma transformação', 'Ten moves of a transformation'),
    stepsS: L('Não é uma sequência rígida: os movimentos se repetem, se sobrepõem e se adaptam ao problema.', 'Not a rigid sequence: moves repeat, overlap and adapt to the problem.'),
    selT: L('Diferentes problemas, diferentes caminhos', 'Different problems, different paths'),
    selS: L('Selecione o tipo de problema para ver quais movimentos ganham ênfase e que abordagem faz mais sentido.', 'Select the type of problem to see which moves gain emphasis and which approach makes most sense.'),
    emph: L('Movimentos em destaque', 'Moves in focus'),
    approach: L('Abordagem', 'Approach'),
    tooling: L('Ferramentas típicas', 'Typical tooling'),
    evidence: L('Evidência neste portfólio', 'Evidence in this portfolio'),
    artifacts: L('Artefatos', 'Artifacts'),
    principlesT: L('Princípios de trabalho', 'Working principles'),
    principles: [
      L('Começar pela necessidade de negócio, não pela tecnologia.', 'Start with the business need, not the technology.'),
      L('Entender o processo antes de propor uma solução.', 'Understand the process before proposing a solution.'),
      L('Conectar necessidades locais a padrões corporativos.', 'Connect local needs with enterprise standards.'),
      L('Tornar visíveis responsabilidades, decisões e dependências.', 'Make ownership, decisions and dependencies visible.'),
      L('Medir resultados, não apenas entregas.', 'Measure outcomes, not just delivery.')
    ]
  };

  PF.method = [
    { n: 1, t: L('Entender o negócio', 'Understand the business'), p: L('Contexto, estratégia da área, partes interessadas e o que significa “bom resultado” para quem decide.', 'Context, the area’s strategy, stakeholders and what a “good outcome” means to decision-makers.'), a: L('Mapa de stakeholders, charter de uma página', 'Stakeholder map, one-page charter') },
    { n: 2, t: L('Descobrir o problema', 'Discover the problem'), p: L('Separar sintoma de causa: entrevistas estruturadas, SIPOC e mapeamento do processo atual.', 'Separate symptom from cause: structured interviews, SIPOC and mapping of the current process.'), a: L('SIPOC, mapa AS-IS', 'SIPOC, AS-IS map') },
    { n: 3, t: L('Estabelecer a linha de base', 'Establish the baseline'), p: L('Sem linha de base não há como demonstrar valor: volume, tempo, erros e custo antes de qualquer mudança.', 'Without a baseline there is no way to show value: volume, time, errors and cost before any change.'), a: L('Baseline de tempo e volume', 'Time and volume baseline') },
    { n: 4, t: L('Analisar causas-raiz', 'Analyse root causes'), p: L('Ishikawa e análise de lacunas para evitar automatizar um processo quebrado.', 'Ishikawa and gap analysis to avoid automating a broken process.'), a: L('Ishikawa, análise de lacunas', 'Ishikawa, gap analysis') },
    { n: 5, t: L('Avaliar alternativas', 'Evaluate alternatives'), p: L('Mudar o processo, usar o que já existe, low-code, RPA, IA ou não fazer nada — com custo, risco e sustentação comparados.', 'Change the process, reuse what exists, low-code, RPA, AI or do nothing — comparing cost, risk and supportability.'), a: L('Matriz de alternativas', 'Options matrix') },
    { n: 6, t: L('Priorizar por valor e viabilidade', 'Prioritise by value and feasibility'), p: L('Critérios explícitos e comparáveis, como o score de viabilidade Y(x), com decisão registrada.', 'Explicit, comparable criteria such as the Y(x) viability score, with the decision recorded.'), a: L('Score Y(x), backlog priorizado', 'Y(x) score, prioritised backlog') },
    { n: 7, t: L('Desenhar a solução', 'Design the solution'), p: L('To-be, requisitos e arquitetura, escolhendo a tecnologia mais simples que resolve o problema.', 'To-be, requirements and architecture, choosing the simplest technology that solves the problem.'), a: L('PDD/SDD, arquitetura', 'PDD/SDD, architecture') },
    { n: 8, t: L('Validar riscos e controles', 'Validate risks and controls'), p: L('Segurança, DLP, exceções, responsabilidade humana e rastreabilidade antes de colocar em produção.', 'Security, DLP, exceptions, human accountability and traceability before going live.'), a: L('Checklist de riscos e controles', 'Risk and control checklist') },
    { n: 9, t: L('Entregar e monitorar', 'Deliver and monitor'), p: L('Implantação, acompanhamento de indicadores e comparação com a linha de base.', 'Deployment, indicator tracking and comparison against the baseline.'), a: L('KPIs, revisões 30/60/90 dias', 'KPIs, 30/60/90-day reviews') },
    { n: 10, t: L('Melhorar continuamente', 'Improve continuously'), p: L('Lições aprendidas e lacunas recorrentes voltam à descoberta; a documentação permanece viva.', 'Lessons learned and recurring gaps feed back into discovery; documentation stays alive.'), a: L('SOP vivo, histórico de decisões', 'Living SOP, decision history') }
  ];

  PF.problems = [
    { id: 'rules', t: L('Processo repetitivo e baseado em regras, com dados estruturados', 'Repetitive, rule-based process with structured data'), steps: [3, 5, 7, 8, 9], a: L('Automação de processos (RPA) ou low-code, com tratamento explícito de exceções e execução rastreável.', 'Process automation (RPA) or low-code, with explicit exception handling and traceable execution.'), tools: 'UiPath · Power Automate · SAP', ev: 'case-05' },
    { id: 'judg', t: L('Informação não estruturada que exige julgamento', 'Unstructured information that requires judgement'), steps: [2, 5, 7, 8], a: L('IA como apoio à decisão: classifica e explica, regras determinísticas decidem o que é seguro e a pessoa responsável valida.', 'AI as decision support: it classifies and explains, deterministic rules decide what is safe and an accountable person validates.'), tools: 'Copilot · Rules · Human review', ev: 'case-02' },
    { id: 'vis', t: L('Falta de visibilidade sobre entrega ou desempenho', 'Lack of visibility into delivery or performance'), steps: [3, 6, 9, 10], a: L('Modelo de dados simples, indicadores com definição clara e cadência de governança; só depois a ferramenta de BI.', 'A simple data model, clearly defined indicators and a governance cadence; the BI tool comes after.'), tools: 'Excel · GitHub · Power BI', ev: 'case-03' },
    { id: 'unstable', t: L('Processo instável ou sem documentação', 'Unstable or undocumented process'), steps: [1, 2, 3, 4], a: L('Corrigir o processo primeiro: mapear, estabelecer linha de base e simplificar antes de decidir se automatizar.', 'Fix the process first: map it, set a baseline and simplify before deciding whether to automate.'), tools: 'SIPOC · Ishikawa · BPMN', ev: 'case-01' },
    { id: 'prag', t: L('Planilha ou ferramenta legada que resolve bem', 'Spreadsheet or legacy tooling that already works well'), steps: [3, 5, 7, 9], a: L('Solução pragmática: às vezes SQL, VBA e Excel entregam o resultado sem nova aplicação, licença ou projeto.', 'Pragmatic solution: sometimes SQL, VBA and Excel deliver the result without a new application, licence or project.'), tools: 'SQL · VBA · Excel', ev: 'case-08' }
  ];

  /* --------------------------------------------------------- Credentials */
  PF.credUI = {
    legend: L('Legenda de status', 'Status legend'),
    note: L('Certificações oficiais só são exibidas quando validadas. Itens sem comprovação de exame são identificados como curso, trilha ou treinamento preparatório.', 'Official certifications are shown only when validated. Items without proof of an exam are labelled as course, learning path or preparatory training.'),
    langT: L('Idiomas', 'Languages'),
    status: {
      official: L('Certificação oficial', 'Official certification'),
      course: L('Curso concluído', 'Course completed'),
      path: L('Learning path concluído', 'Learning path completed'),
      prep: L('Treinamento preparatório', 'Preparatory training'),
      progress: L('Em andamento', 'In progress'),
      planned: L('Exame planejado', 'Exam planned'),
      degree: L('Graduação concluída', 'Degree completed')
    }
  };

  PF.creds = [
    { c: L('Business & Process Management', 'Business & Process Management'), items: [
      { n: L('BPM / BPMN', 'BPM / BPMN'), s: 'course' },
      { n: L('Six Sigma and the Organization', 'Six Sigma and the Organization'), o: 'Kennesaw State University', s: 'course' },
      { n: L('UiPath Process Mining', 'UiPath Process Mining'), o: 'UiPath Academy', s: 'course' }
    ] },
    { c: L('Artificial Intelligence', 'Artificial Intelligence'), items: [
      { n: L('Microsoft AI-102 — Azure AI Solution', 'Microsoft AI-102 — Azure AI Solution'), s: 'prep' },
      { n: L('Azure AI Foundry', 'Azure AI Foundry'), s: 'path' },
      { n: L('Python for Applied AI', 'Python for Applied AI'), s: 'course' },
      { n: L('Generative AI Integration', 'Generative AI Integration'), s: 'course' }
    ] },
    { c: L('Automation', 'Automation'), items: [
      { n: L('UiPath Automation Developer Associate', 'UiPath Automation Developer Associate'), o: 'UiPath Academy', s: 'course' },
      { n: L('UiPath Automation Business Analyst', 'UiPath Automation Business Analyst'), o: 'UiPath', s: 'progress' },
      { n: L('Power Automate & Microsoft 365 Copilot (Advanced)', 'Power Automate & Microsoft 365 Copilot (Advanced)'), s: 'course' },
      { n: 'n8n', s: 'course' },
      { n: 'Zapier', s: 'course' }
    ] },
    { c: L('Information Security', 'Information Security'), items: [
      { n: L('ISO/IEC 27001', 'ISO/IEC 27001'), o: 'EXIN', s: 'course' },
      { n: L('Microsoft SC-900 — Security, Compliance & Identity', 'Microsoft SC-900 — Security, Compliance & Identity'), s: 'path' }
    ] },
    { c: L('Enterprise Technology', 'Enterprise Technology'), items: [
      { n: L('SAP S/4HANA — Finance, Controlling, ABAP', 'SAP S/4HANA — Finance, Controlling, ABAP'), s: 'course' }
    ] },
    { c: L('Leadership & Finance', 'Leadership & Finance'), items: [
      { n: L('Finanças para Não Financeiros', 'Finance for Non-Financial Professionals'), o: 'UC Irvine · Coursera', s: 'course' },
      { n: L('IT Project Management & Cross-Border Business Communication', 'IT Project Management & Cross-Border Business Communication'), s: 'course' },
      { n: L('Agile / Scrum', 'Agile / Scrum'), s: 'course' }
    ] },
    { c: L('Academic Background', 'Academic Background'), items: [
      { n: L('Sistemas de Informação', 'Information Systems'), o: 'Mackenzie · 2012', s: 'degree' }
    ] }
  ];

  PF.languages = [
    { n: L('Português', 'Portuguese'), l: L('Nativo', 'Native') },
    { n: L('Inglês', 'English'), l: L('Fluente', 'Fluent') },
    { n: L('Espanhol', 'Spanish'), l: L('Fluente', 'Fluent') },
    { n: L('Alemão', 'German'), l: L('Intermediário (3 anos de estudo; leitura mais forte que conversação)', 'Intermediate (3 years of study; reading stronger than conversation)') }
  ];

  PF.contact = {
    email: 'bruno.q.d.ferreira47@gmail.com',
    linkedin: 'https://www.linkedin.com/in/bruno-queiroz-281125125/',
    cv: 'https://brunoqdf47.github.io/Bruno_Queiroz_CV.pdf',
    loc: L('São Paulo, Brasil', 'São Paulo, Brazil'),
    t: L('Vamos transformar complexidade em resultados.', 'Let’s turn complexity into outcomes.'),
    copy: L('Copiar e-mail', 'Copy e-mail'),
    copied: L('E-mail copiado', 'E-mail copied'),
    mail: L('Enviar e-mail', 'Send e-mail'),
    li: 'LinkedIn',
    cvLabel: L('Baixar currículo (PDF)', 'Download CV (PDF)')
  };
})();
