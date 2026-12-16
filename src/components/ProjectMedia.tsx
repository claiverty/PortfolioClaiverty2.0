import type { projects } from '../content';
import { lang, t } from '../lib/site';

export function ProjectMedia({ item }: { item: (typeof projects)[number] }) {
  if (!item.steps) return <div className="project-media media-image"><img src="/sagarana.jpg" alt={item.name} loading="lazy" /></div>;

  return <div className={`project-media workflow workflow-${item.id}`}>
    <div className="workflow-title"><span className="mono">{t.flow}</span><strong>{item.name}</strong></div>
    <ol>{item.steps[lang].map((step) => <li key={step}><span aria-hidden="true">↳</span>{step}</li>)}</ol>
  </div>;
}
