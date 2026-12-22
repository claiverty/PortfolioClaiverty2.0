import { BrainCircuit, Cloud, Database, LayoutTemplate, Server, Smartphone } from 'lucide-react';
import { lang } from '../lib/site';
import './technologies.css';

const areas = [
  {
    icon: LayoutTemplate,
    pt: 'Frontend',
    en: 'Frontend',
    technologies: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Angular', 'Tailwind CSS'],
  },
  {
    icon: Server,
    pt: 'Backend',
    en: 'Backend',
    technologies: ['Node.js', 'NestJS', 'Python', 'Java', 'Spring Boot', 'Deno'],
  },
  {
    icon: BrainCircuit,
    pt: 'IA',
    en: 'AI',
    technologies: [
      'LLMs', 'RAG', 'Embeddings',
      lang === 'pt' ? 'Agentes de IA' : 'AI Agents',
      lang === 'pt' ? 'Multiagentes' : 'Multi-agents',
      'MCP', 'Tool Calling', 'Guardrails',
      lang === 'pt' ? 'Streaming de LLMs' : 'LLM Streaming',
      lang === 'pt' ? 'IA multimodal' : 'Multimodal AI',
    ],
  },
  {
    icon: Database,
    pt: 'Dados',
    en: 'Data',
    technologies: ['PostgreSQL', 'MySQL', 'MongoDB', 'pgvector', 'Row-Level Security'],
  },
  {
    icon: Cloud,
    pt: 'Cloud & DevOps',
    en: 'Cloud & DevOps',
    technologies: ['Linux', 'VPS', 'Docker', 'CI/CD', 'GitHub Actions', 'Cloudflare', 'Vercel'],
  },
  {
    icon: Smartphone,
    pt: 'Mobile',
    en: 'Mobile',
    technologies: ['Swift', 'SwiftUI', 'React Native', 'Flutter'],
  },
];

export function Technologies() {
  return (
    <section className="technologies wrap" id="tecnologias" aria-labelledby="technologies-title">
      <div className="technology-layout technology-layout-grid">
        <header className="technology-heading">
          <h2 id="technologies-title">{lang === 'pt' ? 'Tecnologias' : 'Technologies'}<span>.</span></h2>
          <div className="technology-summary">
            <p className="mono">{lang === 'pt' ? 'Stack e competências' : 'Stack and skills'}</p>
            <p>{lang === 'pt' ? 'Engenharia de software e IA' : 'Software and AI engineering'}</p>
          </div>
        </header>
        <div className="technologies-grid">
          {areas.map(({ icon: Icon, pt, en, technologies }) => (
            <article className="technology-area" key={en}>
              <div className="technology-area-heading">
                <h3>{lang === 'pt' ? pt : en}</h3>
                <Icon className="technology-icon" size={24} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <ul aria-label={lang === 'pt' ? pt : en}>
                {technologies.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
