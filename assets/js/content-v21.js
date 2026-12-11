/* Bruno Queiroz — Professional Portfolio v2.1
   Strategic evolution on top of v2.0: positioning ("From Business Insight to Technical Execution"),
   Case 03 restructured, Case 09 (financial reconciliation) and Case 10 (industrial AI, generalised).
   Loaded after content-visuals.js. Nothing here may contain proprietary or confidential material. */
(function () {
  'use strict';
  var PF = window.PF, L = PF.L;
  var H = PF.ui.hero;

  /* ------------------------------------------------------------ positioning */
  H.role = 'AI & Automation | Business Analysis';
  H.roleSub = 'Enterprise IT · Solution Architecture · Digital Transformation';
  H.nowL = L('Cargo atual:', 'Current role:');
  H.subtitle = L('Do insight de negócio à execução técnica.', 'From business insight to technical execution.');
  H.intro = L(
    'Atuo na interseção entre análise de negócios, tecnologia corporativa e execução técnica. Combino resolução estratégica de problemas com experiência prática em infraestrutura de TI, aplicações corporativas, automação inteligente, dados e IA para transformar desafios complexos em soluções concretas e escaláveis.',
    'My expertise lies at the intersection of business analysis, enterprise technology and technical execution. I combine strategic problem-solving with hands-on experience in IT infrastructure, enterprise applications, intelligent automation, data analytics and AI to turn complex business challenges into practical, scalable solutions.');
  var oldAbout = H.about;
  H.about = [
    oldAbout[0],
    H.intro,
    L('Em vez de tratar a tecnologia como ponto de partida, concentro-me em entender o problema de negócio, escolher a abordagem adequada e garantir que a solução possa ser implementada, operada e sustentada em ambientes corporativos reais.',
      'Rather than treating technology as the starting point, I focus on understanding the business problem, choosing the right approach and making sure the solution can be implemented, operated and sustained in a real enterprise environment.'),
    oldAbout[1],
    oldAbout[3],
    L('Meu diferencial não é quantas tecnologias conheço, mas o quão bem as combino para resolver problemas de negócio.',
      'My differentiator is not how many technologies I know, but how effectively I combine them to solve business problems.')
  ];

  PF.ui.diff.items.unshift({
    h: L('Do problema de negócio à solução funcional', 'From business problem to working solution'),
    p: L('Combino análise de negócios com experiência técnica prática, o que me permite ir além dos requisitos e recomendações, validar a viabilidade, construir soluções funcionais e viabilizar sua implementação em ambientes corporativos.',
      'I combine business analysis with hands-on technical experience, enabling me to move beyond requirements and recommendations to validate feasibility, build functional solutions and support their implementation within enterprise environments.')
  });
  PF.ui.e2e = {
    t: L('De ponta a ponta', 'End to end'),
    steps: [
      { h: L('Entendimento do negócio', 'Business understanding'), p: L('Problema, processo e linha de base', 'Problem, process and baseline') },
      { h: L('Desenho da solução', 'Solution design'), p: L('Alternativas, viabilidade e restrições reais', 'Alternatives, feasibility and real constraints') },
      { h: L('Execução técnica', 'Technical execution'), p: L('Protótipo, integração e implantação', 'Prototype, integration and deployment') },
      { h: L('Valor de negócio', 'Business value'), p: L('Indicadores, governança e adoção', 'Indicators, governance and adoption') }
    ]
  };
  PF.ui.footer.v = 'Bruno Queiroz — Professional Portfolio v2.1.2';
  PF.caseUI.domains.ind = L('IA Industrial', 'Industrial AI');
  PF.caseUI.conf = {
    t: L('CASE PROTEGIDO POR CONFIDENCIALIDADE', 'CONFIDENTIALITY-PROTECTED CASE'),
    p: L('Este case apresenta uma visão tecnológica generalizada, baseada em experiência profissional com IA industrial. Detalhes proprietários de equipamentos, parâmetros operacionais, especificidades da implementação e informações corporativas confidenciais foram intencionalmente omitidos. Todas as representações visuais e demonstrações são conceituais.',
      'This case presents a generalized technology overview inspired by professional experience in industrial AI. Proprietary equipment details, operational parameters, implementation specifics and confidential business information have been intentionally excluded. All visuals and demonstrations are conceptual.')
  };
  PF.caseUI.relatedT = L('Cases relacionados', 'Related cases');

  /* ----------------------------------------------------------------- pillars */
  function pil(id) { return PF.pillars.filter(function (p) { return p.id === id; })[0]; }
  function cat(a, b) { return { pt: a.pt + ' ' + b.pt, en: a.en + ' ' + b.en }; }
  var p1 = pil('p1'), p3 = pil('p3'), p4 = pil('p4'), p5 = pil('p5'), p6 = pil('p6'), p2 = pil('p2');
  p1.approach = cat(p1.approach, L('Quando necessário, valido a viabilidade técnica antes de recomendar, avaliando alternativas — inclusive a de não automatizar.', 'Where needed I validate technical feasibility before recommending, weighing the alternatives — including not automating.'));
  p1.examples.push(L('Conciliação financeira: reconhecer que replicar o passo manual em um robô não era a melhor abordagem', 'Financial reconciliation: recognising that copying the manual steps into a bot was not the best approach'));
  p1.links.push(['case', '09']);
  p3.examples.push(L('IA aplicada a processos administrativos, apoio à decisão e a uma iniciativa industrial em estágio de proposta', 'AI applied to administrative processes, decision support and an industrial initiative at proposal stage'));
  p3.links.push(['case', '10']);
  p4.approach = cat(p4.approach, L('Isso inclui entender o que é preciso para levar uma solução do conceito à operação corporativa: ambientes, acessos, hospedagem e publicação.', 'That includes understanding what it takes to move a solution from concept to enterprise operation: environments, access, hosting and publishing.'));
  p4.examples.push(L('Plataforma de inteligência de portfólio ponta a ponta: GitHub, Python, JSON/Excel, Power BI e hospedagem corporativa', 'End-to-end portfolio intelligence platform: GitHub, Python, JSON/Excel, Power BI and enterprise hosting'));
  p4.links.push(['case', '03']);
  p5.approach = cat(p5.approach, L('A vivência corporativa, industrial e de engenharia é a base da minha capacidade de analisar necessidades complexas.', 'Corporate, industrial and engineering experience is the foundation of how I analyse complex needs.'));
  p5.links.push(['case', '10']);
  p6.examples.push(L('Dados, dashboards e indicadores de governança de portfólio; resultados de conciliação apresentados por exceção', 'Data, dashboards and portfolio-governance indicators; reconciliation results presented by exception'));
  p6.links.push(['case', '09']);
  p2.approach = cat(p2.approach, L('Essa base sustenta a forma como estruturo iniciativas, coordeno especialistas e conduzo entregas multidisciplinares.', 'That foundation supports how I structure initiatives, coordinate specialists and run multidisciplinary delivery.'));

  /* ------------------------------------------------------- helper to find cases */
  function cs(id) { return PF.cases.filter(function (c) { return c.id === id; })[0]; }
  var STG = function (dev) { return dev; };

  /* =========================================================== CASE 03 (rewrite) */
  var c3 = cs('03');
  c3.title = L('Plataforma de Inteligência de Portfólio de Automação (ponta a ponta)', 'End-to-End Automation Portfolio Intelligence Platform');
  c3.short = L('Da governança do portfólio ao processamento de dados, à inteligência gerencial e à hospedagem corporativa — uma única solução integrada, com a maturidade de cada componente declarada.',
    'From portfolio governance to integrated data processing, business intelligence and enterprise deployment — one integrated solution, with the maturity of every component stated.');
  c3.metric = L('5 camadas integradas · 7 gates de maturidade · orquestração ainda em desenvolvimento', '5 integrated layers · 7 maturity gates · orchestration still in development');
  c3.skills = [L('Governança de portfólio', 'Portfolio governance'), L('Processamento de dados (Python)', 'Data processing (Python)'), L('Business intelligence', 'Business intelligence'), L('Implantação corporativa (IIS)', 'Enterprise deployment (IIS)')];
  c3.domains = ['value', 'ba', 'lead', 'auto'];
  c3.pillars = ['p6', 'p4', 'p1'];
  c3.labs = ['pipe', 'dash', 'roi'];
  c3.trust = [
    ['real', L('Implementado: GitHub como fonte de verdade, dashboard HTML interativo e hospedagem em IIS (VM em VMware vSphere)', 'Implemented: GitHub as source of truth, interactive HTML dashboard and IIS hosting (VM on VMware vSphere)')],
    ['real', L('Scripts desenvolvidos: detecção de alterações e geração de JSON; atualização do Excel; publicação por script batch', 'Scripts developed: change detection and JSON generation; Excel update; batch-script publishing')],
    ['proposed', L('Em desenvolvimento: integração completa e orquestração autônoma do ciclo de atualização e publicação; Power BI em evolução', 'In development: full integration and autonomous orchestration of the update-and-publish cycle; Power BI evolving')],
    ['concept', L('A demonstração usa dados sintéticos e não é a implementação real', 'The demonstration uses synthetic data and is not the real implementation')]
  ];
  c3.ctx = L(
    'A partir de uma área de IA e automação em estruturação, desenhei os mecanismos de governança: intake, priorização, acompanhamento de projetos, indicadores, maturidade de entrega e comunicação gerencial. Mas desenhar processos não bastava: a gestão precisava dessas informações como inteligência utilizável, atualizada e confiável.',
    'Starting from an AI and automation area that was being set up, I designed the governance mechanisms: intake, prioritisation, project follow-up, indicators, delivery maturity and management communication. Designing processes was not enough: leadership needed that information as usable, current and trustworthy intelligence.');
  c3.challenge = L(
    'Transformar o status disperso de dezenas de iniciativas em uma fonte única, processada de forma repetível e publicada para a gestão — sem criar um relatório mais caro de produzir do que o trabalho que descreve e sem confundir “publicado” com “saudável”.',
    'Turn the scattered status of dozens of initiatives into a single source, processed repeatably and published for management — without building a report that costs more to produce than the work it describes, and without confusing “published” with “healthy”.');
  c3.analysis = L(
    'Tratei como um problema de ponta a ponta: onde mora a verdade (GitHub), como detectar o que mudou, como estruturar os dados, quem consome (Power BI e um portfólio interativo), onde hospedar com segurança e como reduzir o esforço manual de cada atualização. Cada camada foi avaliada por viabilidade e custo de manutenção antes de ser construída.',
    'I treated it as an end-to-end problem: where the truth lives (GitHub), how to detect what changed, how to structure the data, who consumes it (Power BI and an interactive portfolio), where to host it securely and how to cut the manual effort of every update. Each layer was assessed for feasibility and maintenance cost before being built.');
  c3.contrib = L(
    'Além de desenhar o modelo de governança e os gates de maturidade, desenvolvi a infraestrutura que o sustenta: scripts Python que detectam atualizações e geram arquivos JSON; outro script que atualiza automaticamente a planilha Excel usada pelo Power BI e pelo dashboard; o portfólio interativo em HTML; a hospedagem em IIS, em uma máquina virtual no VMware vSphere; o acesso à pasta de publicação; e um script batch que simplifica a publicação de novas versões. Estou integrando esses componentes para tornar o ciclo progressivamente autônomo.',
    'Beyond designing the governance model and maturity gates, I built the infrastructure behind it: Python scripts that detect updates and generate JSON files; another script that automatically updates the Excel workbook feeding Power BI and the dashboard; the interactive HTML portfolio; hosting on IIS, on a virtual machine in VMware vSphere; access to the publishing folder; and a batch script that simplifies publishing new versions. I am now integrating these components to make the cycle progressively autonomous.');
  c3.decisions = L(
    '• GitHub como fonte única de verdade: o status vive onde o trabalho acontece.\n• Detecção de mudanças em vez de reprocessar tudo.\n• Camada de dados estruturada (JSON/Excel) desacoplada de quem consome.\n• A hospedagem IIS refere-se à aplicação HTML; o Power BI segue o seu próprio serviço.\n• Evidência acima de opinião: um gate só conta quando confirmado; progresso parcial vale 50%.\n• Declarar maturidade: nada em desenvolvimento é apresentado como concluído.',
    '• GitHub as the single source of truth: status lives where the work happens.\n• Change detection instead of reprocessing everything.\n• A structured data layer (JSON/Excel) decoupled from its consumers.\n• IIS hosting refers to the HTML application; Power BI follows its own service.\n• Evidence over opinion: a gate only counts when confirmed; partial progress counts as 50%.\n• Stating maturity: nothing in development is presented as finished.');
  c3.solution = L(
    'GitHub (fonte de verdade) → Python (detecção de mudanças e processamento) → JSON / Excel (camada de dados) → Power BI + dashboard HTML interativo → hospedagem corporativa em IIS. Uma camada de orquestração e automação da publicação está em desenvolvimento. A simulação abaixo percorre esse ciclo com dados sintéticos.',
    'GitHub (source of truth) → Python (change detection and processing) → JSON / Excel (data layer) → Power BI + interactive HTML dashboard → enterprise hosting on IIS. An orchestration and publishing-automation layer is in development. The simulation below walks through that cycle with synthetic data.');
  c3.impact = L(
    'Entregue: fonte única de informações, dashboard interativo hospedado e comparação entre revisões usados no acompanhamento gerencial. Esperado: ciclo de atualização progressivamente autônomo e status mais confiável. Não há métricas de economia, produtividade ou disponibilidade divulgadas; os números da demonstração são sintéticos.',
    'Delivered: a single information source, a hosted interactive dashboard and review-to-review comparison used in management follow-up. Expected: a progressively autonomous update cycle and more reliable status. No savings, productivity or availability metrics are published; figures in the demonstration are synthetic.');
  c3.lessons = L(
    'Governança sem dados utilizáveis vira burocracia; dados sem governança viram ruído. Integrar as duas pontas exigiu entender de negócio, de dados e de infraestrutura — e dizer com clareza o que já funciona e o que ainda não.',
    'Governance without usable data becomes bureaucracy; data without governance becomes noise. Integrating both ends required understanding business, data and infrastructure — and saying clearly what works today and what does not yet.');
  c3.deep = L(
    '<h4>Modelo de maturidade</h4><p>Cada gate vale 100% (confirmado), 50% (parcial) ou 0% (pendente). <b>Maturidade = média dos sete gates.</b> Mede maturidade de entrega, não percentual de trabalho concluído. A governança é avaliada à parte.</p>' +
    '<h4>Situação atual por componente</h4><div class="tbl"><table><tr><th>Componente</th><th>Situação atual</th></tr><tr><td>GitHub como fonte de verdade</td><td>Implementado</td></tr><tr><td>Python: detecção de mudanças, geração de JSON e atualização do Excel</td><td>Scripts desenvolvidos</td></tr><tr><td>Dashboard HTML interativo, hospedado em IIS (VM em vSphere), com publicação por script batch</td><td>Processo funcional</td></tr><tr><td>Power BI (consome a camada de dados; não é hospedado no IIS)</td><td>Em evolução</td></tr><tr><td>Orquestração autônoma do ciclo completo</td><td>Em desenvolvimento</td></tr></table></div>' +
    '<h4>Como chegou até aqui (histórico)</h4><div class="tbl"><table><tr><th>Passo</th><th>Papel no início</th><th>Hoje</th></tr><tr><td>Excel</td><td>Estrutura e consolidação</td><td>Fonte de dados estruturada, atualizada por script</td></tr><tr><td>Dashboard HTML</td><td>Filtros e detalhe por projeto</td><td>Hospedado em IIS</td></tr><tr><td>Checkpoints</td><td>Histórico e comparação entre revisões</td><td>Mantido</td></tr><tr><td>GitHub</td><td>Planejado para rastreabilidade</td><td>Fonte de verdade do portfólio</td></tr><tr><td>Python</td><td>Prova de conceito de detecção de mudanças</td><td>Scripts desenvolvidos</td></tr><tr><td>Power BI</td><td>Relatório e mapa de calor planejados</td><td>Em evolução</td></tr></table></div>' +
    '<h4>Onze etapas em três fases</h4><div class="tbl"><table><tr><th>Fase</th><th>Etapas</th><th>Situação</th></tr><tr><td>1 · Estabelecer a base</td><td>0–2</td><td>Entregue</td></tr><tr><td>2 · Tornar a entrega visível e governável</td><td>3–7</td><td>Entregue em grande parte</td></tr><tr><td>3 · Automatizar e escalar a inteligência de portfólio</td><td>8–10</td><td>Parcialmente implementada; integração e orquestração em desenvolvimento</td></tr></table></div>' +
    '<p class="note">Não são divulgadas topologias, endereços, credenciais ou configurações. No laboratório, o dashboard e o simulador de maturidade usam dados sintéticos e um conjunto genérico de sete gates.</p>',
    '<h4>Maturity model</h4><p>Each gate scores 100% (confirmed), 50% (partial) or 0% (pending). <b>Maturity = average of the seven gates.</b> It measures delivery maturity, not percentage of work done. Governance is assessed separately.</p>' +
    '<h4>Current status by component</h4><div class="tbl"><table><tr><th>Component</th><th>Current status</th></tr><tr><td>GitHub as source of truth</td><td>Implemented</td></tr><tr><td>Python: change detection, JSON generation and Excel update</td><td>Scripts developed</td></tr><tr><td>Interactive HTML dashboard, hosted on IIS (VM on vSphere), published with a batch script</td><td>Working process</td></tr><tr><td>Power BI (consumes the data layer; not hosted on IIS)</td><td>Evolving</td></tr><tr><td>Autonomous orchestration of the full cycle</td><td>In development</td></tr></table></div>' +
    '<h4>How it got here (history)</h4><div class="tbl"><table><tr><th>Step</th><th>Role at the start</th><th>Today</th></tr><tr><td>Excel</td><td>Structure and consolidation</td><td>Structured data source, updated by script</td></tr><tr><td>HTML dashboard</td><td>Filters and project detail</td><td>Hosted on IIS</td></tr><tr><td>Checkpoints</td><td>History and review-to-review comparison</td><td>Maintained</td></tr><tr><td>GitHub</td><td>Planned for traceability</td><td>Source of truth for the portfolio</td></tr><tr><td>Python</td><td>Proof of concept for change detection</td><td>Scripts developed</td></tr><tr><td>Power BI</td><td>Report and heat map planned</td><td>Evolving</td></tr></table></div>' +
    '<h4>Eleven stages in three phases</h4><div class="tbl"><table><tr><th>Phase</th><th>Stages</th><th>Status</th></tr><tr><td>1 · Establish the foundation</td><td>0–2</td><td>Delivered</td></tr><tr><td>2 · Make delivery visible and governable</td><td>3–7</td><td>Largely delivered</td></tr><tr><td>3 · Automate and scale portfolio intelligence</td><td>8–10</td><td>Partly implemented; integration and orchestration in development</td></tr></table></div>' +
    '<p class="note">No topologies, addresses, credentials or configurations are disclosed. In the lab, the dashboard and the maturity simulator use synthetic data and a generic set of seven gates.</p>');

  /* infrastructure evidence in existing cases (kept short: one capability, not a skills list) */
  var infraPT = '<h4>Do conceito à operação corporativa</h4><p>Levar uma solução à operação exige mais do que o fluxo: provisionamento de máquinas virtuais, ambientes de desenvolvimento, teste e produção, permissões no Windows Server, segmentação de rede e hospedagem de aplicações internas, sempre dentro das restrições de acesso, segurança e integração. Nenhuma topologia ou configuração é divulgada.</p>';
  var infraEN = '<h4>From concept to enterprise operation</h4><p>Moving a solution into operation takes more than the workflow: virtual-machine provisioning, development, test and production environments, Windows Server permissions, network segmentation and hosting of internal applications, always within access, security and integration constraints. No topology or configuration is disclosed.</p>';
  [cs('04'), cs('05')].forEach(function (c) { c.deep = { pt: c.deep.pt + infraPT, en: c.deep.en + infraEN }; });
  cs('04').solution = L(cs('04').solution.pt + ' Entender o que sustenta a solução em operação — ambientes, permissões e rede — fez parte do desenho.', cs('04').solution.en + ' Understanding what keeps the solution running — environments, permissions and network — was part of the design.');

  /* ================================================================ CASE 09 */
  PF.cases.push({
    id: '09', domains: ['ba', 'auto', 'value'], stages: ['dev'], labs: ['recon'], pillars: ['p1', 'p4', 'p6'], spotlight: true,
    title: L('Resolver em horas o que ficou meses sem solução', 'Solving in Hours What Remained Unresolved for Months'),
    short: L('Conciliação financeira SAP e automação baseada em regras: em vez de copiar o passo manual para um robô, mudei a abordagem.', 'SAP financial reconciliation & rule-based automation: instead of copying the manual steps into a bot, I changed the approach.'),
    metric: L('Ordem de grandeza: dezenas de milhares de linhas · centenas de portadores de cartão · versão inicial funcional em cerca de duas horas', 'Order of magnitude: tens of thousands of rows · hundreds of cardholders · initial working version in about two hours'),
    skills: [L('Resolução de problemas', 'Problem solving'), L('Regras de negócio', 'Business rules'), L('Python e VBScript', 'Python & VBScript'), L('Exceções para revisão humana', 'Human-review exceptions')],
    trust: [
      ['real', L('Solução funcional: uma primeira versão foi construída e funciona com as regras e as fontes descritas', 'Working solution: a first version was built and works with the rules and sources described')],
      ['unmeasured', L('Adoção operacional: o grau de uso pela área financeira não é afirmado aqui', 'Operational adoption: the extent of use by the finance team is not stated here')],
      ['proposed', L('Evolução: melhorias e ampliação seguem em desenvolvimento', 'Evolution: improvements and extension are still in development')],
      ['indiv', L('Análise do problema, escolha da abordagem e construção da solução', 'Problem analysis, choice of approach and construction of the solution')],
      ['illus', L('A simulação é fictícia e anonimizada; não reproduz a implementação corporativa. Sem percentual de conciliação automática nem economia divulgados', 'The simulation is fictional and anonymised; it does not reproduce the corporate implementation. No automatic-match rate or saving is published')]
    ],
    ctx: L('Após a implantação do SAP, a área financeira tinha dificuldade para conciliar despesas de cartões corporativos. O processo envolvia centenas de portadores de cartão e uma base de dezenas de milhares de linhas, com as informações distribuídas em extrações de fontes diferentes.',
      'After the SAP go-live, finance struggled to reconcile corporate-card expenses. The process involved hundreds of cardholders and a base of tens of thousands of rows, with the information spread across extractions from different sources.'),
    challenge: L('Durante meses, tentou-se criar uma referência comum entre as fontes para que os usuários conciliassem com filtros, PROCV e tabelas dinâmicas. A abordagem seguia insuficiente para a necessidade real da área.',
      'For months, the effort was to build a common reference between the sources so users could reconcile with filters, lookups and pivot tables. The approach remained insufficient for what finance actually needed.'),
    analysis: L('Em vez de reproduzir o procedimento manual em um robô RPA, analisei o problema: quais regras de negócio realmente decidem se um lançamento corresponde ao outro, onde estão as exceções e o que precisa de olhar humano. Concluí que o problema era de regras determinísticas e organização de dados — não de interação com tela.',
      'Instead of replicating the manual procedure in an RPA bot, I analysed the problem: which business rules actually decide whether one entry matches another, where the exceptions are and what needs a human eye. I concluded it was a problem of deterministic rules and data organisation — not of screen interaction.'),
    contrib: L('Compreendi o problema e as regras financeiras, avaliei alternativas tecnológicas, reconheci que RPA não era a ferramenta ideal e construí diretamente uma solução utilizável pela área: Python com regras determinísticas de conciliação, processamento e organização dos dados, VBScript e Excel como interface operacional e de apresentação, acionada por um único botão.',
      'I understood the problem and the financial rules, weighed technology alternatives, recognised that RPA was not the right tool and built a solution the business could use directly: Python with deterministic reconciliation rules, data processing and organisation, VBScript and Excel as the operating and presentation interface, triggered by a single button.'),
    decisions: L('• Regras determinísticas e explicáveis antes de qualquer abordagem probabilística.\n• Exceções organizadas para revisão humana, não escondidas.\n• Excel como interface, porque é onde a área de finanças já trabalha.\n• Resultados por exceção: o que conciliou fica resumido; o que não conciliou fica detalhado.',
      '• Deterministic, explainable rules before any probabilistic approach.\n• Exceptions organised for human review, not hidden.\n• Excel as the interface, because it is where finance already works.\n• Results by exception: what matched is summarised; what did not is detailed.'),
    solution: L('A solução gera automaticamente um painel consolidado, informações resumidas de acompanhamento, registros conciliados, colaboradores com pendências, itens não localizados, detalhamento individual e as informações que exigem revisão humana. Na simulação abaixo, execute uma conciliação fictícia entre duas fontes e explore as visões de exceção.',
      'The solution automatically produces a consolidated dashboard, summary follow-up information, matched records, employees with pending items, items not found, individual detail and the information that needs human review. In the simulation below, run a fictional reconciliation between two sources and explore the exception views.'),
    impact: L('Uma versão funcional inicial foi desenvolvida em cerca de duas horas, para um problema que permanecia sem solução adequada havia meses. Isso não é tempo de processamento nem economia comprovada de horas operacionais; a solução não elimina a validação humana nem substitui o trabalho da área financeira.',
      'A first working version was built in about two hours for a problem that had lacked an adequate solution for months. That is neither processing time nor proven operational hours saved; the solution does not remove human validation or replace the finance team’s work.'),
    lessons: L('O ponto central não é Python: é saber quando a ferramenta mais óbvia — um robô — não é a certa, e ter profundidade técnica para construir a alternativa em vez de apenas especificá-la.',
      'The point is not Python: it is knowing when the most obvious tool — a bot — is not the right one, and having the technical depth to build the alternative rather than only specify it.'),
    deep: L('<h4>Do problema à decisão</h4><ol class="flow"><li><b>1 · Compreender</b><span>Regras financeiras e fontes de dados</span></li><li><b>2 · Questionar</b><span>Por que a abordagem anterior não resolvia</span></li><li><b>3 · Avaliar</b><span>RPA × regras determinísticas</span></li><li><b>4 · Construir</b><span>Python, VBScript e Excel</span></li><li><b>5 · Revisar</b><span>Exceções para decisão humana</span></li></ol>' +
      '<h4>Regras de exemplo da simulação</h4><ul><li>Mesma referência e mesmo valor → conciliado (cada lançamento do ERP só é usado uma vez).</li><li>Mesma referência e valor diferente → divergência.</li><li>Referência repetida no extrato → duplicidade, para validação.</li><li>Sem referência: mesmo colaborador, mesmo valor e data dentro da janela (regra opcional) → candidato por chave secundária, que depende de confirmação humana; se houver mais de um candidato, é ambíguo. Nenhum dos dois é contado como conciliado.</li><li>Sem correspondência → não localizado.</li></ul>' +
      '<p class="note">As regras da simulação são genéricas e fictícias; não reproduzem a lógica da implementação corporativa.</p>',
      '<h4>From problem to decision</h4><ol class="flow"><li><b>1 · Understand</b><span>Financial rules and data sources</span></li><li><b>2 · Question</b><span>Why the previous approach did not solve it</span></li><li><b>3 · Assess</b><span>RPA vs deterministic rules</span></li><li><b>4 · Build</b><span>Python, VBScript and Excel</span></li><li><b>5 · Review</b><span>Exceptions for human decision</span></li></ol>' +
      '<h4>Example rules in the simulation</h4><ul><li>Same reference and same amount → matched (each ERP entry is used only once).</li><li>Same reference, different amount → divergence.</li><li>Reference repeated in the statement → duplicate, for validation.</li><li>No reference: same employee, same amount and date within the window (optional rule) → secondary-key candidate, which needs human confirmation; with more than one candidate it is ambiguous. Neither is counted as matched.</li><li>No counterpart → not found.</li></ul>' +
      '<p class="note">The simulation rules are generic and fictional; they do not reproduce the corporate implementation’s logic.</p>')
  });

  /* ================================================================ CASE 10 */
  PF.cases.push({
    id: '10', domains: ['ind', 'ai', 'auto'], stages: ['discovery', 'concept'], labs: ['edge'], pillars: ['p3', 'p5'], spotlight: true, conf: true,
    title: L('Inteligência industrial: Edge AI e Machine Learning', 'Industrial Intelligence: Edge AI & Machine Learning'),
    short: L('Como dados de sensores de um equipamento industrial, computação local e machine learning podem apoiar decisões de processo — dentro de limites validados e com supervisão.',
      'How sensor data from industrial equipment, local computing and machine learning can support process decisions — within validated limits and under supervision.'),
    metric: L('Iniciativa em estágio de proposta · visão conceitual e generalizada · sem resultados divulgados', 'Initiative at proposal stage · conceptual, generalised view · no results disclosed'),
    skills: [L('IA industrial', 'Industrial AI'), L('Edge computing', 'Edge computing'), L('Dados e processo físico', 'Data & physical process'), L('Decisão dentro de limites validados', 'Decisions within validated limits')],
    trust: [
      ['proposed', L('A iniciativa está em estágio de proposta; nada é apresentado como implantado em produção', 'The initiative is at proposal stage; nothing is presented as deployed in production')],
      ['team', L('Trabalho colaborativo em uma iniciativa corporativa em andamento; não é uma criação individual', 'Collaborative work on an ongoing corporate initiative; not an individual creation')],
      ['concept', L('Exemplo hipotético, independente da iniciativa real: regra determinística, não um modelo de machine learning treinado; valores fictícios', 'Hypothetical example, independent of the real initiative: a deterministic rule, not a trained machine-learning model; fictional values')],
      ['unmeasured', L('Nenhum resultado, parâmetro ou dado real é divulgado', 'No real result, parameter or data is disclosed')]
    ],
    ctx: L('Minha experiência com IA não se limita a processos administrativos e copilotos. Participo de uma iniciativa corporativa em andamento que explora IA e machine learning aplicados a equipamentos industriais.',
      'My AI experience is not limited to administrative processes and copilots. I take part in an ongoing corporate initiative exploring AI and machine learning applied to industrial equipment.'),
    challenge: L('Equipamentos industriais costumam operar com sequências e ajustes pré-definidos. Dados de sensores abrem a possibilidade de decidir com base na condição real do processo — desde que segurança, qualidade e supervisão sejam preservadas. A simulação usa um exemplo hipotético, sem relação com o equipamento ou o processo da iniciativa real.',
      'Industrial equipment often runs on pre-defined sequences and settings. Sensor data opens the possibility of deciding from the real condition of the process — provided safety, quality and oversight are preserved. The simulation uses a hypothetical example, unrelated to the equipment or process of the real initiative.'),
    analysis: L('A abordagem conceitual tem camadas distintas: tornar o processo visível com dados; treinar um modelo sobre dados coletados; executar a inferência localmente, perto da máquina; e só então considerar aplicar um ajuste — sempre dentro de limites previamente validados. Separar essas etapas evita atribuir “aprendizado em tempo real” ou “controle autônomo” onde não existem.',
      'The conceptual approach has distinct layers: make the process visible with data; train a model on collected data; run inference locally, close to the machine; and only then consider applying an adjustment — always within previously validated limits. Keeping these steps apart avoids attributing “real-time learning” or “autonomous control” where neither exists.'),
    contrib: L('Atuo na ponte entre negócio e tecnologia desta iniciativa colaborativa: ajudo a enquadrar o problema, a conectar dados, computação local e processo físico em uma visão coerente e a tornar explícitas as condições para uma adoção segura — limites validados, supervisão e separação clara entre aprendizado, atualização e ação. Os equipamentos e os modelos são trabalho dos especialistas envolvidos.',
      'I work on the business-to-technology bridge of this collaborative initiative: helping frame the problem, connecting data, local computing and the physical process into one coherent view, and making the conditions for safe adoption explicit — validated limits, supervision and a clear separation between learning, update and action. The equipment and the models are the work of the specialists involved.'),
    decisions: L('• Visibilidade primeiro: sem dados confiáveis não há o que ensinar a um modelo.\n• Inferência local e determinística para a decisão; aprendizado do modelo acontece fora da operação, sobre dados coletados.\n• Atualizar o modelo é uma liberação deliberada e versionada, não um processo contínuo.\n• Qualquer parâmetro só é aplicado dentro de limites validados e com supervisão.\n• Distinguir sempre o proposto do implementado.',
      '• Visibility first: without reliable data there is nothing to teach a model.\n• Local, deterministic inference for the decision; model learning happens outside operation, on collected data.\n• Updating the model is a deliberate, versioned release, not a continuous process.\n• Any parameter is applied only within validated limits and under supervision.\n• Always distinguish what is proposed from what is implemented.'),
    solution: L('Fluxo conceitual: equipamento industrial → dados de sensores → computação na borda (edge) → machine learning → insights operacionais → ajustes de processo validados. A demonstração abaixo é um exemplo hipotético, independente da iniciativa real: uma regra determinística simples — não um modelo treinado — e limites fictícios mostram como uma recomendação baseada em dados se compara a um agendamento fixo e é contida por limites validados.',
      'Conceptual flow: industrial equipment → sensor data → edge computing → machine learning → operational insights → validated process adjustments. The demonstration below is a hypothetical example, independent of the real initiative: a simple deterministic rule — not a trained model — and fictional limits show how a data-based recommendation compares with a fixed schedule and is bounded by validated limits.'),
    impact: L('Nenhum resultado é divulgado e nenhum ganho é afirmado: a iniciativa está em estágio de proposta. O valor para este portfólio é demonstrar entendimento de IA aplicada ao contexto industrial — a conexão entre tecnologia, processos físicos e valor operacional — além de automações administrativas.',
      'No result is disclosed and no gain is claimed: the initiative is at proposal stage. The value for this portfolio is demonstrating an understanding of AI applied in an industrial context — the connection between technology, physical processes and operational value — beyond administrative automation.'),
    lessons: L('Em ambiente industrial, a pergunta mais importante nem sempre é “o modelo acerta?”, mas “o que acontece quando erra, quem supervisiona e quais são os limites?”. Essa mentalidade vale para qualquer IA aplicada a processos reais.',
      'In an industrial setting the most important question is not always “is the model right?” but “what happens when it is wrong, who supervises and what are the limits?”. That mindset applies to any AI applied to real processes.'),
    deep: L('<h4>Quatro conceitos que não se misturam</h4><div class="tbl"><table><tr><th>Conceito</th><th>Onde e quando</th><th>O que NÃO é</th></tr><tr><td>Inferência local</td><td>Na borda, durante a operação</td><td>Não treina nada</td></tr><tr><td>Aprendizado do modelo</td><td>Offline, sobre dados coletados</td><td>Não ocorre continuamente em tempo real</td></tr><tr><td>Atualização do modelo</td><td>Liberação deliberada e versionada</td><td>Não é automática</td></tr><tr><td>Aplicação de parâmetros</td><td>Dentro de limites validados, com supervisão</td><td>Não é controle autônomo irrestrito</td></tr></table></div>' +
      '<h4>Camadas conceituais</h4><ul><li>Máquina: equipamento e sensores.</li><li>Conectividade: aquisição de dados.</li><li>Dados: armazenamento e transporte.</li><li>Aplicação: inferência e monitoramento, integrados a sistemas de supervisão.</li></ul>' +
      '<p class="note">Visão generalizada, sem nomes de equipamentos, projetos, parâmetros, dados ou arquiteturas proprietárias.</p>',
      '<h4>Four concepts that must not be mixed</h4><div class="tbl"><table><tr><th>Concept</th><th>Where and when</th><th>What it is NOT</th></tr><tr><td>Local inference</td><td>At the edge, during operation</td><td>Does not train anything</td></tr><tr><td>Model learning</td><td>Offline, on collected data</td><td>Does not happen continuously in real time</td></tr><tr><td>Model update</td><td>Deliberate, versioned release</td><td>Not automatic</td></tr><tr><td>Parameter application</td><td>Within validated limits, supervised</td><td>Not unrestricted autonomous control</td></tr></table></div>' +
      '<h4>Conceptual layers</h4><ul><li>Machine: equipment and sensors.</li><li>Connectivity: data acquisition.</li><li>Data: storage and transport.</li><li>Application: inference and monitoring, integrated with supervision systems.</li></ul>' +
      '<p class="note">Generalised view, with no equipment names, project names, parameters, data or proprietary architecture.</p>')
  });

  /* ---------------------------------------------------------- case order */
  var ORDER = ['01', '03', '09', '10', '04', '02', '05', '06', '07', '08'];
  PF.cases.sort(function (a, b) { return ORDER.indexOf(a.id) - ORDER.indexOf(b.id); });

  /* ------------------------------------------------------ viz for the cases */
  var V = PF.viz;
  V['03'] = {
    quote: L('Governança sem dados utilizáveis vira burocracia; dados sem governança viram ruído.', 'Governance without usable data becomes bureaucracy; data without governance becomes noise.'),
    rel: L('Mostra como integrei análise de negócio, governança, dados, BI, desenvolvimento e infraestrutura em uma única solução — e como declaro a maturidade de cada parte.', 'Shows how I integrated business analysis, governance, data, BI, development and infrastructure into one solution — and how I state the maturity of each part.'),
    flowT: L('Arquitetura em camadas', 'Layered architecture'),
    flow: [L('GitHub (fonte de verdade)', 'GitHub (source of truth)'), L('Python (detecção e processamento)', 'Python (change detection & processing)'), L('JSON / Excel (camada de dados)', 'JSON / Excel (data layer)'), L('Dashboard HTML → hospedado no IIS', 'HTML dashboard → hosted on IIS'), L('Power BI (outro consumidor, fora do IIS)', 'Power BI (separate consumer, not on IIS)')],
    hl: 1,
    call: L('A orquestração que automatiza o ciclo completo ainda está em desenvolvimento. A hospedagem em IIS refere-se à aplicação HTML.', 'The orchestration that automates the full cycle is still in development. IIS hosting refers to the HTML application.'),
    vis: { k: 'pipe', t: L('Maturidade de cada componente', 'Maturity of each component') },
    related: ['09', '04']
  };
  V['09'] = {
    kpis: [
      { v: L('Dezenas de milhares', 'Tens of thousands'), l: L('de linhas de dados financeiros', 'of rows of financial data') },
      { v: L('Centenas', 'Hundreds'), l: L('de portadores de cartão corporativo', 'of corporate cardholders') },
      { v: L('Meses', 'Months'), l: L('com o problema sem solução adequada', 'with the problem lacking an adequate solution') },
      { v: L('≈ 2 horas', '≈ 2 hours'), l: L('até a primeira versão funcional (tempo de desenvolvimento, não de processamento)', 'to a first working version (development time, not processing time)') }
    ],
    quote: L('O ponto não é Python: é reconhecer quando um robô não é a ferramenta certa.', 'The point is not Python: it is recognising when a bot is not the right tool.'),
    rel: L('Mostra capacidade de resolver um problema complexo de ponta a ponta: entender, questionar a abordagem, escolher a tecnologia e entregar valor direto a quem usa.', 'Shows end-to-end problem solving: understanding, questioning the approach, choosing the technology and delivering value directly to the people who use it.'),
    flowT: L('Do problema à solução', 'From problem to solution'),
    flow: [L('Extrações das duas fontes', 'Extractions from both sources'), L('Regras de conciliação', 'Reconciliation rules'), L('Execução por um clique', 'One-click run'), L('Painel consolidado', 'Consolidated dashboard'), L('Exceções para revisão humana', 'Exceptions for human review')],
    hl: 1,
    call: L('Antes: filtros, PROCV e tabelas dinâmicas. Depois: regras determinísticas e exceções organizadas. A validação humana continua.', 'Before: filters, lookups and pivot tables. After: deterministic rules and organised exceptions. Human validation remains.'),
    vis: { k: 'recon', t: L('Antes e depois', 'Before and after') },
    related: ['05', '03']
  };
  V['10'] = {
    quote: L('A pergunta industrial não é só “o modelo acerta?”, mas “quais são os limites e quem supervisiona?”.', 'The industrial question is not only “is the model right?” but “what are the limits and who supervises?”.'),
    rel: L('Mostra que minha experiência com IA alcança o contexto industrial: a conexão entre dados, computação local e processos físicos.', 'Shows that my AI experience reaches the industrial context: the connection between data, local computing and physical processes.'),
    flowT: L('Fluxo conceitual', 'Conceptual flow'),
    flow: [L('Equipamento industrial', 'Industrial equipment'), L('Dados de sensores', 'Sensor data'), L('Computação na borda', 'Edge computing'), L('Machine learning', 'Machine learning'), L('Insights operacionais', 'Operational insights'), L('Ajustes validados', 'Validated adjustments')],
    hl: 2,
    call: L('Visão generalizada e conceitual. Nenhum equipamento, parâmetro, dado ou arquitetura real é representado.', 'Generalised and conceptual. No real equipment, parameter, data or architecture is represented.'),
    vis: { k: 'edge', t: L('Representação conceitual (genérica)', 'Conceptual representation (generic)') },
    related: ['02', '03']
  };
  V['04'].related = ['03', '05'];
  V['02'].related = ['10', '01'];
  V['01'].related = ['03', '09'];
  V['05'].related = ['09', '04'];
  PF.viz.ui.relatedT = PF.caseUI.relatedT;
})();
