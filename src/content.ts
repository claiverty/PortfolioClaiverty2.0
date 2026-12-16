export const projects = [
  {
    id: 'digibusca', name: 'DigiBusca', company: 'DigiUP',
    pt: ['Prospecção comercial com IA', 'Busca de empresas, gestão de leads e preparação de contatos pelo WhatsApp.', 'Desenvolvi o produto da arquitetura à produção. O agente usa o contexto do lead e o histórico da conversa para preparar respostas em modo rascunho ou automático. Políticas no PostgreSQL isolam os dados de cada conta.'],
    en: ['AI-assisted sales prospecting', 'Company discovery, lead management, and outreach preparation through WhatsApp.', 'I built the product from architecture to production. The agent uses lead context and conversation history to draft or send replies. PostgreSQL policies isolate each account’s data.'],
    steps: { pt: ['Encontrar empresas', 'Qualificar leads', 'Preparar contato'], en: ['Find companies', 'Qualify leads', 'Prepare outreach'] },
    stack: 'Next.js · React · TypeScript · PostgreSQL',
  },
  {
    id: 'digiticket', name: 'DigiTicket', company: '',
    pt: ['Eventos e ingressos', 'Venda, reserva e validação de ingressos por QR Code.', 'Implementei controle transacional de estoque para manter a consistência durante reservas e compras simultâneas. Testes automatizados cobrem os fluxos críticos.'],
    en: ['Events and ticketing', 'Ticket sales, reservations, and QR code validation.', 'I implemented transactional inventory control to keep stock consistent during concurrent reservations and purchases. Automated tests cover critical flows.'],
    steps: { pt: ['Reservar', 'Emitir', 'Validar'], en: ['Reserve', 'Issue', 'Validate'] },
    stack: 'React · TypeScript · NestJS · PostgreSQL',
  },
  {
    id: 'comercial-sagarana', name: 'Comercial Sagarana', company: '',
    pt: ['Ofertas e gestão de vendas', 'Um sistema para publicar ofertas e acompanhar vendas diárias.', 'Digitalizei o controle de vendas e desenvolvi um painel de faturamento. As integrações de contato contribuíram para um aumento mensal reportado de 40% nas ligações e 22% nas solicitações de rota.'],
    en: ['Promotions and sales management', 'A system for publishing promotions and tracking daily sales.', 'I digitized sales tracking and built a revenue dashboard. Contact integrations contributed to reported monthly increases of 40% in calls and 22% in direction requests.'],
    stack: 'React · JavaScript · Vite · PostgreSQL',
  },
];

export const copy = {
  pt: {
    role: 'Engenheiro de Software e IA', intro: 'Construo sistemas, integrações e agentes de IA para automatizar operações.',
    work: 'Projetos', experience: 'Experiência', about: 'Sobre', contact: 'Contato', view: 'Ver projeto', explore: 'Ver projetos',
    back: 'Todos os projetos', flow: 'Fluxo do produto', next: 'Próximo projeto', skip: 'Ir para o conteúdo',
    hub: 'Agentes, copilotos e processamento de documentos com IA em produção.',
    founder: 'Fundador e Desenvolvedor de Software', studio: 'Desenvolvimento de produtos e sistemas para clientes, da arquitetura à produção.',
    bio: 'Trabalho com engenharia de software e IA, da definição de arquitetura à operação. Minha atuação reúne desenvolvimento de produtos, integrações e automação de processos.',
    contactTitle: 'Vamos conversar?', location: 'Brasília, Brasil',
  },
  en: {
    role: 'Software & AI Engineer', intro: 'I build software systems, integrations, and AI agents that automate business operations.',
    work: 'Projects', experience: 'Experience', about: 'About', contact: 'Contact', view: 'View project', explore: 'View projects',
    back: 'All projects', flow: 'Product workflow', next: 'Next project', skip: 'Skip to content',
    hub: 'Production AI agents, copilots, and document processing.',
    founder: 'Founder & Software Developer', studio: 'Product and client systems development, from architecture to production.',
    bio: 'I work across software and AI engineering, from architecture to operations. My work spans product development, integrations, and process automation.',
    contactTitle: 'Let’s talk', location: 'Brasília, Brazil',
  },
};
