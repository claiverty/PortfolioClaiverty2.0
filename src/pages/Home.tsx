import { ProjectMedia } from '../components/ProjectMedia';
import { projects } from '../content';
import { lang, route, t } from '../lib/site';
import { Hero } from '../sections/Hero';

export function Home() {
  return <>
    <Hero />
    <section className="section wrap about" id="sobre" aria-labelledby="about-title">
      <h2 id="about-title">{t.about}<span>.</span></h2><p>{t.bio}</p>
    </section>
    <section className="section wrap" id="experiencia" aria-labelledby="experience-title">
      <h2 id="experience-title">{t.experience}<span>.</span></h2>
      <article className="experience"><h3>Acelera Hub</h3><div><strong>AI Engineer</strong><p>{t.hub}</p></div></article>
      <article className="experience"><h3>DigiUP</h3><div><strong>{t.founder}</strong><p>{t.studio}</p><a href={route('digibusca')}>DigiBusca ↗</a></div></article>
    </section>
    <section className="work" id="projetos" aria-labelledby="work-title">
      <div className="wrap section">
        <header className="work-heading"><h2 id="work-title">{t.work}<span>.</span></h2><p className="mono">{lang === 'pt' ? 'Software e IA em produção' : 'Software and AI in production'}</p></header>
        <div className="projects">
          {projects.map((item) => <article className="project" key={item.id}>
            <a className="project-link" href={route(item.id)} aria-label={`${t.view}: ${item.name}`}>
              <ProjectMedia item={item} />
              <div className="project-caption">
                <div><h3>{item.name}</h3><p>{item[lang][0]}</p></div>
                <span className="arrow" aria-hidden="true">↗</span>
              </div>
            </a>
          </article>)}
        </div>
      </div>
    </section>
  </>;
}
