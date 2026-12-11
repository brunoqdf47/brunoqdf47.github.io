/* Per-case visual content for the case view (flows, layers, relevance, progressive steps).
   Everything here restates facts already present in the cases; nothing new is claimed. */
(function () {
  'use strict';
  var L = PF.L;
  PF.viz = {
    '01': {
      quote: L('Antes de escolher qualquer tecnologia, a demanda precisa estar qualificada.', 'Before any technology is chosen, the demand has to be qualified.'),
      rel: L('Mostra como transformo uma demanda vaga em uma oportunidade qualificada e priorizada.', 'Shows how I turn a vague demand into a qualified, prioritised opportunity.'),
      flowT: L('Como funciona', 'How it works'),
      flow: [L('Formulário de intake', 'Intake form'), 'Power Automate', L('Issue no GitHub', 'GitHub issue'), L('Score Y(x)', 'Y(x) score'), L('Prioridade P1–P4', 'Priority P1–P4'), L('Fila de entrega', 'Delivery queue')],
      hl: 3,
      call: L('Uma decisão de arquitetura. Durante a implementação, uma política de DLP restringiu a integração originalmente planejada entre o formulário e o GitHub. Revisei a arquitetura para encontrar uma alternativa compatível com as políticas de segurança e rastreabilidade — veja o Case 04.', 'An architecture decision. During implementation, a data-loss-prevention (DLP) policy restricted the originally planned integration between the form and GitHub. I reviewed the architecture to find an alternative compatible with security and traceability policies — see Case 04.'),
      callLink: '04'
    },
    '02': {
      quote: L('A automação constrói a evidência. A IA ajuda a interpretar. As pessoas decidem.', 'Automation builds the evidence. AI helps interpret it. People make the decision.'),
      rel: L('Mostra como decido onde a IA agrega valor em um problema de negócio complexo — e onde ela deve parar.', 'Shows how I decide where AI adds value in a complex business problem — and where it must stop.'),
      layersT: L('Como foi desenhado', 'How it is designed'),
      layers: [
        { k: 'det', t: L('Camada determinística', 'Deterministic layer'), d: L('Calcula e valida indicadores conhecidos.', 'Calculates and validates known indicators.'), rows: [[L('Dados de ERP / estoque', 'ERP / inventory data'), L('Estoque atual · consumo · compras · movimentos · demanda', 'Current stock · consumption · purchases · movements · demand')], [L('Indicadores de negócio', 'Business indicators'), L('Cobertura · dias sem movimento · tendência de consumo · recorrência de compra · demanda futura · provisão existente', 'Coverage · days without movement · consumption trend · purchase recurrence · future demand · existing provision')], [L('Sinais de risco', 'Risk signals'), L('Materiais candidatos à revisão de negócio', 'Candidate materials requiring business review')]] },
        { k: 'ai', t: L('Camada de IA', 'AI layer'), d: L('Explica padrões, organiza evidências e apoia a investigação.', 'Explains patterns, organises evidence and supports investigation.'), rows: [[L('Explicação assistida', 'AI-assisted explanation'), L('O que mudou? Qual evidência falta? O que o analista deve verificar?', 'What changed? What is still missing? What should the analyst verify?')]] },
        { k: 'hum', t: L('Camada humana', 'Human layer'), d: L('Confirma o contexto e assume a decisão.', 'Confirms the context and owns the decision.'), rows: [[L('Revisão humana', 'Human review'), L('Compras · Planejamento · Finanças / Controladoria', 'Purchasing · Planning · Finance / Controlling')], [L('Decisão registrada', 'Documented decision'), L('Decisão · motivo · responsável · data · evidência de apoio', 'Decision · reason · owner · date · supporting evidence')]] }
      ],
      stepsT: L('Implementação progressiva', 'Progressive implementation'),
      steps: [
        [L('Descobrir', 'Discover'), L('Mapear o processo, os envolvidos e as regras.', 'Map the process, stakeholders and rules.'), 'real', L('Praticado', 'Practiced')],
        [L('Estruturar', 'Structure'), L('Criar uma base histórica confiável de materiais.', 'Create a reliable historical material dataset.'), 'proposed', L('Proposto', 'Proposed')],
        [L('Visualizar', 'Visualize'), L('Mostrar indicadores de risco e tendências no Power BI.', 'Show risk indicators and trends in Power BI.'), 'proposed', L('Proposto', 'Proposed')],
        [L('Governar', 'Govern'), L('Registrar decisões, motivos e responsáveis.', 'Record decisions, reasons and ownership.'), 'proposed', L('Proposto', 'Proposed')],
        [L('Ampliar', 'Augment'), L('Adicionar explicações assistidas por IA e investigação guiada.', 'Add AI-assisted explanations and guided investigation.'), 'concept', L('Conceitual', 'Conceptual')],
        [L('Aprender', 'Learn'), L('Usar o histórico validado de decisões em análises futuras.', 'Use validated decision history in future analysis.'), 'concept', L('Futuro', 'Future')]
      ],
      call: L('A IA não foi o ponto de partida. Dados confiáveis, regras de negócio e responsabilidade pela decisão vieram primeiro.', 'AI was not the starting point. Reliable data, business rules and decision ownership came first.')
    },
    '03': {
      quote: L('Dar à liderança uma visão transparente do portfólio de automação.', 'Give leadership a transparent view of the automation portfolio.'),
      rel: L('Mostra como organizo, acompanho e comunico entrega e valor de um portfólio.', 'Shows how I organise, track and communicate delivery and value across a portfolio.'),
      flowT: L('Ciclo de vida de uma iniciativa', 'Life of an initiative'),
      flow: ['Discovery', L('Desenho', 'Design'), L('Construção', 'Build'), 'Test / UAT', L('Produção', 'Production')],
      hl: 2,
      call: L('Cada passagem de etapa depende de evidências confirmadas (gates), não de percepção. O simulador abaixo usa dados sintéticos.', 'Each stage change depends on confirmed evidence (gates), not perception. The simulator below uses synthetic data.')
    },
    '04': {
      quote: L('Uma restrição é informação sobre o ambiente.', 'A constraint is information about the environment.'),
      rel: L('Mostra como projeto integrações que conquistam a confiança da área de segurança, em vez de pedir exceções.', 'Shows how I design integrations that earn security’s trust instead of asking for exceptions.'),
      flowT: L('Desenho escolhido', 'Selected design'),
      flow: ['Microsoft Forms', 'Power Automate', L('E-mail (JSON)', 'E-mail (JSON)'), 'UiPath Dispatcher', L('Fila', 'Queue'), 'UiPath Performer', 'GitHub'],
      hl: 2,
      call: L('Duas restrições: a política de DLP bloqueia o conector HTTP genérico e o GitHub interno não é alcançável pela nuvem. A solução executa a chamada de dentro da rede.', 'Two constraints: the DLP policy blocks the generic HTTP connector and the internal GitHub is unreachable from the cloud. The solution makes the call from inside the network.')
    },
    '05': {
      quote: L('Um robô só é de nível produtivo se tratar exceções, segredos e logs.', 'A bot is only production-grade if it handles exceptions, secrets and logging.'),
      rel: L('Mostra como construo automações SAP que podem ser auditadas, reexecutadas e mantidas.', 'Shows how I build SAP automations that can be audited, re-run and maintained.'),
      flowT: L('Padrão comum às quatro', 'Pattern shared by all four'),
      flow: [L('Gatilho', 'Trigger'), 'SAP · Excel', L('Regras de negócio', 'Business rules'), L('Exceções', 'Exceptions'), L('Log por linha', 'Per-row log'), L('Relatório / registro', 'Report / posting')],
      hl: 3,
      call: L('Credenciais ficam em Orchestrator Assets, nunca no fluxo; exceções de negócio são separadas das de sistema.', 'Credentials live in Orchestrator Assets, never in the workflow; business exceptions are kept apart from system exceptions.')
    },
    '06': {
      quote: L('Apoiar uma aplicação é uma decisão de negócio, não apenas um chamado.', 'Supporting an application is a business decision, not just a ticket.'),
      rel: L('Mostra como conecto TI à produtividade da engenharia por meio de disponibilidade, acesso e custo.', 'Shows how I connect IT to engineering productivity through availability, access and cost.'),
      flowT: L('Modelo operacional', 'Operating model'),
      flow: [L('Solicitação de acesso', 'Access request'), L('Validação (perfil e política)', 'Validation (role & policy)'), L('Concessão', 'Grant'), L('Acompanhamento de licenças', 'Licence tracking'), L('Otimização de custo', 'Cost optimisation')],
      hl: 1,
      call: L('Automatizo apenas onde as regras são estáveis. O simulador abaixo é ilustrativo e usa números fictícios.', 'I automate only where the rules are stable. The simulator below is illustrative and uses fictional numbers.')
    },
    '07': {
      quote: L('Liderar em TI é, em grande parte, tornar prioridades, responsabilidades e dependências visíveis.', 'Leading in IT is, in large part, making priorities, ownership and dependencies visible.'),
      rel: L('Mostra a base de liderança por trás do que depois construí em intake e governança de portfólio.', 'Shows the leadership foundation behind what I later built in intake and portfolio governance.'),
      flowT: L('Como opero', 'How I operate'),
      flow: [L('Prioridades das áreas', 'Business priorities'), L('Responsáveis e dependências visíveis', 'Visible ownership & dependencies'), L('Time e fornecedores alinhados', 'Team & suppliers aligned'), L('Acompanhamento até o fim', 'Follow-through'), L('Alinhamento com a TI global', 'Global alignment')],
      hl: 1,
      call: L('Não é um projeto isolado: é um modo de operar. O simulador abaixo é ilustrativo.', 'This is not a single project: it is a way of operating. The simulator below is illustrative.')
    },
    '08': {
      quote: L('Uma solução pragmática que transformou horas em segundos.', 'A pragmatic solution that turned hours into seconds.'),
      rel: L('Mostra como resolvo problemas reais com a ferramenta mais simples que funciona.', 'Shows how I solve real problems with the simplest tool that works.'),
      flowT: L('Como funciona', 'How it works'),
      flow: [L('Registros de acesso', 'Access records'), 'SQL', 'VBA & Excel', L('Horas por colaborador', 'Hours per employee'), L('Relatório por empresa', 'Report per company')],
      hl: 2,
      call: L('Ordem de grandeza aproximada (≈ 4 h → ≈ 5 s por empresa), sem contar a revisão humana. Os dados do simulador são sintéticos.', 'Approximate order of magnitude (≈ 4 h → ≈ 5 s per company), excluding human review. Simulator data is synthetic.')
    }
  };
  PF.viz.ui = {
    test: L('TESTE PARA VER FUNCIONANDO', 'TEST IT TO SEE HOW IT WORKS'),
    close: L('✕ Fechar e voltar', '✕ Close and go back'),
    closeBig: L('✕ Fechar e voltar', '✕ Close and go back'),
    jump: L('Ir ao teste', 'Jump to the test'),
    of: L('de', 'of'),
    summary: { p: L('Desafio de negócio', 'Business challenge'), c: L('Minha contribuição', 'My contribution'), o: L('Resultado / status', 'Outcome / status'), r: L('Por que importa', 'Why it matters') },
    status: L('Real, reconstruído e em evolução', 'Real experience, demonstration and evolution'),
    deepT: L('Opcional: aprofundamento técnico', 'Optional: technical deep dive'),
    how: L('Como funciona', 'How it works'),
    key: L('Ponto-chave', 'Key point'),
    seeCase: L('Ver o case', 'See the case'),
    subT: L('As quatro automações', 'The four automations')
  };
})();
