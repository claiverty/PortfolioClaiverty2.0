import { Fragment, type CSSProperties } from 'react';
import { lang, t } from '../lib/site';
import './journey.css';

const entries = [
  {
    name: 'DigiUP', type: 'work',
    pt: { date: 'Jul/2026 — Atual', role: 'Engenheiro de Software', description: ["Desenvolvimento e entrega de 27 projetos digitais e 3 produtos internos.", "Construção de sistemas, APIs, integrações e automações com IA.", "Desenvolvimento ponta a ponta do DigiBusca, com agentes de IA e gestão de leads."] },
    en: { date: 'Jul 2026 — Present', role: 'Software Engineer', description: ["Developed and delivered 27 digital projects and 3 internal products.", "Built systems, APIs, integrations and AI-powered automations.", "Built DigiBusca end to end, including AI agents and lead management."] },
  },
  {
    name: 'Comercial Sagarana', type: 'freelance',
    pt: { date: 'Mai/2026 — Jun/2026', role: 'Desenvolvedor de Software', description: ["Desenvolvi um sistema para gestão de vendas, ofertas e fechamentos.", "Criei um dashboard para acompanhar o faturamento e os fechamentos.", "Integrações contribuíram para aumentos mensais de 40% nas ligações e 22% nas solicitações de rota."] },
    en: { date: 'May 2026 — Jun 2026', role: 'Software Developer', description: ["Developed a system for managing sales, promotions and closings.", "Built a dashboard to track revenue and sales closings.", "Integrations contributed to monthly increases of 40% in calls and 22% in direction requests."] },
  },
  {
    name: 'Acelera Hub', type: 'work',
    pt: { date: 'Mar/2026 — Atual', role: 'Engenheiro de IA', description: ["Construção de agentes e copilotos com RAG, pgvector e tool calling.", "Melhoria de aproximadamente 10 pontos percentuais na taxa de acerto em avaliações controladas.", "IA multimodal para documentos, com mais de 90% de cobertura na classificação com supervisão humana."] },
    en: { date: 'Mar 2026 — Present', role: 'AI Engineer', description: ["Built agents and copilots with RAG, pgvector and tool calling.", "Improved accuracy by approximately 10 percentage points in controlled evaluations.", "Built multimodal document AI with over 90% classification coverage under human supervision."] },
  },
  {
    name: 'Uninter', type: 'study',
    pt: { date: 'Jul/2024 — Dez/2026', role: 'Análise e Desenvolvimento de Sistemas', description: ["Engenharia e arquitetura de software, algoritmos e estruturas de dados.", "Bancos de dados, segurança da informação e qualidade de software."] },
    en: { date: 'Jul 2024 — Dec 2026', role: 'Systems Analysis and Development', description: ["Software engineering and architecture, algorithms and data structures.", "Databases, information security and software quality."] },
  },
  {
    name: 'FSA Sistemas', type: 'freelance',
    pt: { date: 'Set/2022 — Out/2025', role: 'Desenvolvedor Web', description: ["Desenvolvimento de aplicações full stack e APIs REST com React, TypeScript e Node.js.", "Modelagem e integração de bancos PostgreSQL, com autenticação e controle de acesso.", "Levantamento de requisitos, entrega e manutenção de sistemas para clientes."] },
    en: { date: 'Sep 2022 — Oct 2025', role: 'Web Developer', description: ["Built full-stack applications and REST APIs with React, TypeScript and Node.js.", "Modeled and integrated PostgreSQL databases with authentication and access control.", "Gathered requirements, delivered and maintained client systems."] },
  },
  {
    name: 'OneBitCode', type: 'study',
    pt: { date: 'Abr/2022 — Jan/2023', role: 'Curso de Desenvolvimento JavaScript Full Stack', description: ["Formação em desenvolvimento full stack com JavaScript, TypeScript, React, Node.js, PostgreSQL e APIs REST."] },
    en: { date: 'Apr 2022 — Jan 2023', role: 'Full Stack JavaScript Development Course', description: ["Full-stack development training covering JavaScript, TypeScript, React, Node.js, PostgreSQL and REST APIs."] },
  },
] as const;

const groups = [
  { type: 'study', label: lang === 'pt' ? 'Estudo' : 'Education' },
  { type: 'work', label: lang === 'pt' ? 'Trabalho' : 'Work' },
  { type: 'freelance', label: lang === 'pt' ? 'Freelancer' : 'Freelance' },
] as const;

export function Journey() {
  return (
    <section className="journey wrap" id="experiencia" aria-labelledby="experience-title">
      <header className="journey-heading">
        <h2 id="experience-title">{t.experience}<span>.</span></h2>
        <div className="journey-summary">
          <p className="mono">{lang === 'pt' ? 'Desde 2022' : 'Since 2022'}</p>
          <p>{lang === 'pt' ? 'Formação e experiência profissional' : 'Education and professional experience'}</p>
        </div>
      </header>
      <div className="journey-timeline">
        {entries.map(({ name, type, ...entry }, index) => (
          <Fragment key={name}>
            <article
              className={`journey-entry journey-${type}`}
              style={{ '--journey-position': index + 1 } as CSSProperties}
            >
              <div className="journey-meta">
                <span className="journey-category header-glass">{groups.find((group) => group.type === type)?.label}</span>
                <p className="journey-date mono">{entry[lang].date}</p>
              </div>
              <div className="journey-details">
                <h3>{name}</h3>
                <p className="journey-role">{entry[lang].role}</p>
                {name === 'OneBitCode' && <p className="journey-description">{entry[lang].description[0]}</p>}
                {type !== 'study' && (
                  <ul className="journey-description">
                    {entry[lang].description.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                )}
              </div>
            </article>
            <span className="journey-marker" style={{ '--journey-position': index + 1 } as CSSProperties} aria-hidden="true" />
          </Fragment>
        ))}
      </div>
    </section>
  );
}
