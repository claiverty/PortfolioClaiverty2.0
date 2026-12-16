import { ProjectMedia } from '../components/ProjectMedia';
import { projects } from '../content';
import { home, lang, route, t } from '../lib/site';

export function CaseStudy({ item }: { item: (typeof projects)[number] }) {
  const next = projects[(projects.indexOf(item) + 1) % projects.length];
  return <>
    <article className="wrap section case">
      <a href={`${home}#projetos`}>← {t.back}</a>
      <h1>{item.name}<span>.</span></h1>
      <p className="case-lead">{item[lang][1]}</p>
      {item.company && <p className="mono">{item.company}</p>}
      <ProjectMedia item={item} />
      <p className="case-body">{item[lang][2]}</p>
      <p className="mono">{item.stack}</p>
      <a className="action" href={route(next.id)}>{t.next} · {next.name} <span aria-hidden="true">↗</span></a>
    </article>
  </>;
}
