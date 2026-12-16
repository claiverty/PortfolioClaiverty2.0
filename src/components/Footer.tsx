import { t } from '../lib/site';

export function Footer() {
  return <footer id="contato">
    <div className="wrap section">
      <h2>{t.contactTitle}</h2>
      <a className="email" href="mailto:claiverty14@gmail.com">claiverty14@gmail.com ↗</a>
      <div className="socials">
        <a href="https://github.com/claiverty">GitHub ↗</a>
        <a href="https://www.linkedin.com/in/claiverty/">LinkedIn ↗</a>
      </div>
    </div>
  </footer>;
}
