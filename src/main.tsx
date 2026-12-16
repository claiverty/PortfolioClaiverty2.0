import { createRoot } from 'react-dom/client';
import '@fontsource-variable/archivo';
import '@fontsource-variable/geist';
import '@fontsource/ibm-plex-mono/400.css';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { lang, project, t } from './lib/site';
import { ThemeProvider } from './lib/theme';
import { CaseStudy } from './pages/CaseStudy';
import { Home } from './pages/Home';
import './styles/tokens.css';
import './styles/base.css';

document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
document.title = `${project?.name ?? 'Claiverty Rodrigues'} · ${t.role}`;

createRoot(document.getElementById('root')!).render(<ThemeProvider>
  <a className="skip" href="#conteudo">{t.skip}</a>
  <Header />
  <main id="conteudo">{project ? <CaseStudy item={project} /> : <Home />}</main>
  <Footer />
</ThemeProvider>);
