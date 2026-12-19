import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import site from '../data/site.json';
import './style.css';

const projects = site.projects;
const bySlug = Object.fromEntries(projects.map(project => [project.slug, project]));

function App() {
  const [path, setPath] = useState(location.pathname.replace(/\/$/, '') || '/');
  const [filter, setFilter] = useState('All');
  useEffect(() => {
    const onPop = () => setPath(location.pathname.replace(/\/$/, '') || '/');
    addEventListener('popstate', onPop);
    return () => removeEventListener('popstate', onPop);
  }, []);
  useEffect(() => {
    if (path === '/home') { history.replaceState({}, '', '/'); setPath('/'); return; }
    const project = bySlug[path.split('/')[2]];
    document.title = path.startsWith('/projects/') && project ? project.name + ' — ShadowstarDev' : path === '/projects' ? 'Projects — ShadowstarDev' : path === '/contact' ? 'Contact — ShadowstarDev' : path === '/about' ? 'About — ShadowstarDev' : 'ShadowstarDev — Portfolio';
    scrollTo(0, 0);
  }, [path]);
  const go = (to) => (event) => {
    if (event && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) return;
    if (event) event.preventDefault();
    history.pushState({}, '', to); setPath(to);
  };
  const Link = ({ to, children, className = '', ...props }) => <a href={to} onClick={go(to)} className={className} {...props}>{children}</a>;
  const Card = ({ p }) => <Link to={'/projects/' + p.slug} className="card" data-accent={p.accent}>
    <div className="preview"><img src={p.image} alt={p.imageAlt} loading="lazy" /></div>
    <div className="card-copy"><div className="card-title-row"><h3>{p.name}</h3><span className="project-index">↗</span></div>
      <p className="card-summary">{p.summary}</p><div className="meta"><span className="accent">{p.category}</span><span>{p.status} · {p.version}</span></div></div>
  </Link>;
  const Header = ({ crumb, title, children }) => <div className="page-head"><div className="breadcrumb">{crumb}</div><h1>{title}</h1>{children && <p>{children}</p>}</div>;
  const Logs = ({ items }) => <ul className="logs">{items.map((item, i) => <li className="log-row" key={item.date + i}><time className="log-date">{item.date}</time><span className="log-text">{item.text}</span></li>)}</ul>;
  const Stack = () => <div className="stack">{site.stack.map(column => <div className="stack-col" key={column.title}><div className="stack-title">{column.title}</div><ul className="stack-items">{column.items.map(item => <li key={item}>{item}</li>)}</ul></div>)}</div>;
  const ProjectGrid = ({ list }) => <div className="grid">{list.map(p => <Card p={p} key={p.slug} />)}</div>;
  const Home = () => <><section className="hero"><div className="eyebrow">INDEPENDENT BUILDER · SOFTWARE / RESEARCH</div><h1>Systems, questions,<br />and working notes.</h1><p>{site.profile.positioning}</p><div className="actions"><Link to="/projects" className="button primary">View Projects <span className="arrow">↗</span></Link><Link to="/contact" className="button">Contact <span className="arrow">↗</span></Link></div><div className="status-line">STATUS: <b>BUILDING // QUANTUM MIND RESEARCH &amp; CIPHER</b></div></section>
    <section className="section"><div className="section-head"><h2 className="section-title">Featured projects</h2><Link to="/projects" className="text-link">All projects →</Link></div><ProjectGrid list={projects} /></section>
    <section className="section"><div className="section-head"><h2 className="section-title">Currently building</h2><span className="section-kicker">ACTIVE WORKSTREAMS / 03</span></div><div className="focus-list">{site.focus.map(f => { const p = bySlug[f.project]; return <Link className="focus-row" to={'/projects/' + p.slug} key={p.slug}><span className="focus-name">{p.name}</span><span className="focus-phase">{f.phase}</span><span className="focus-status">{p.status}</span></Link>; })}</div></section>
    <section className="section"><div className="section-head"><h2 className="section-title">Recent logs</h2><span className="section-kicker">CHANGELOG / LATEST FIRST</span></div><ul className="logs">{site.logs.map((item,i) => <li key={i}><Link className="log-row" to={'/projects/' + item.project}><time className="log-date">{item.date}</time><span className="log-text">{item.text}</span><span className="log-arrow">↗</span></Link></li>)}</ul></section>
    <section className="section"><div className="section-head"><h2 className="section-title">Technical stack &amp; domains</h2><span className="section-kicker">CURRENT TOOLING</span></div><Stack /></section>
    <section className="section" id="about"><div className="section-head"><h2 className="section-title">About me</h2><span className="section-kicker">METHOD / PRACTICE</span></div><p className="about-copy">{site.profile.about}</p></section></>;
  const Projects = () => <><Header crumb="INDEX / 01" title="Projects">Small tools and research notes, built in public and documented as they evolve.</Header><section className="listing"><div className="filter" role="tablist">{['All','Web & Tools','Cryptography','Research'].map(item => <button key={item} role="tab" aria-selected={filter===item} className={filter===item?'active':''} onClick={()=>setFilter(item)}>{item}</button>)}</div><ProjectGrid list={projects.filter(p=>filter==='All'||p.category===filter)} /></section></>;
  const About = () => <><Header crumb="NOTES / ABOUT" title="Learn by making.">A small practice at the intersection of hands-on software and careful questions.</Header><section className="section"><p className="about-copy">{site.profile.about}</p><div style={{marginTop:28}}><Stack /></div></section></>;
  const Contact = () => <><Header crumb="CONNECT / 01" title="Open channel.">For project questions, research notes, or a useful collaboration:</Header><section className="contact-grid"><a className="contact-card" href={site.profile.github} target="_blank" rel="noreferrer"><b>01 / SOURCE</b><span>GitHub · Shadowstar2 ↗</span></a><a className="contact-card" href={site.profile.colab} target="_blank" rel="noreferrer"><b>02 / NOTEBOOKS</b><span>Google Colab ↗</span></a><a className="contact-card" href={'mailto:'+site.profile.email}><b>03 / EMAIL</b><span>{site.profile.email} ↗</span></a><div className="contact-card"><b>04 / MINECRAFT</b><span>{site.profile.minecraft}</span></div></section></>;
  const Detail = ({ p }) => {
    let content, side;
    if (p.slug === 'shadow-proxy') {
      content = <><section className="subsection"><h2>Architecture overview</h2><p>{p.description}</p><ol>{p.architecture.map(x=><li key={x}>{x}</li>)}</ol></section><section className="subsection"><h2>Quick-link presets</h2><ul>{p.presets.map(x=><li key={x.url}><a href={x.url} target="_blank" rel="noreferrer">{x.label} ↗</a></li>)}</ul></section><section className="subsection"><h2>Changelog</h2><Logs items={p.changelog} /></section><div className="terms" id="terms"><b>Terms of Service</b><p>{p.termsText}</p></div></>;
      side = <SideBox title="Project links"><a href={p.repository} target="_blank" rel="noreferrer">GitHub / Shadow Software ↗</a><a href="#terms">Terms of Service ↓</a></SideBox>;
    } else if (p.slug === 'cipher') {
      content = <><section className="subsection"><h2>Four-stage transform</h2><ol>{p.stages.map(x=><li key={x}>{x}</li>)}</ol></section><section className="subsection"><h2>Wave parameters &amp; key</h2>{p.parameters.map(x=><div className="param" key={x.name}><b>{x.name}</b><span>{x.value}</span></div>)}</section><section className="subsection"><h2>Changelog</h2><Logs items={p.changelog} /></section><div className="terms" id="terms"><b>Terms</b><p>{p.termsText}</p></div></>;
      side = <><SideBox title="Project links"><a href={p.repository} target="_blank" rel="noreferrer">GitHub / Shadow Software ↗</a><a href="#terms">Terms of Use ↓</a></SideBox><div className="sidebox"><h3>Key reminder</h3><p className="mono">BASE85 SHUFFLE KEY REQUIRED FOR DECODING</p></div></>;
    } else {
      content = <><section className="subsection"><h2>Three-phase state model</h2>{p.phases.map(x=><div className="phase-row" key={x.name}><b>{x.name} / {x.state}</b><span>{x.detail}</span></div>)}</section><section className="subsection"><h2>Checks &amp; trade-offs</h2><ul>{p.experiments.map(x=><li key={x}>{x}</li>)}</ul></section><section className="subsection"><h2>Recent work</h2><Logs items={p.changelog} /></section></>;
      side = <><SideBox title="Notebooks">{p.notebooks.map(x=><a key={x.name} href={x.url} target="_blank" rel="noreferrer">{x.name} ↗</a>)}</SideBox><SideBox title="Repository"><a href={p.repository} target="_blank" rel="noreferrer">GitHub ↗</a></SideBox></>;
    }
    return <article className="detail" data-accent={p.accent}><section className="detail-hero"><div className="breadcrumb"><Link to="/projects">PROJECTS</Link> / {p.category.toUpperCase()}</div><h1>{p.name}</h1><p className="detail-summary">{p.description}</p><div className="detail-meta"><span>{p.category}</span><span>{p.status} · {p.version}</span><span>UPDATED {p.updated}</span></div><div className="detail-visual"><img src={p.image} alt={p.imageAlt} /></div></section><div className="detail-layout"><div className="detail-content">{content}</div><aside className="sidecol">{side}</aside></div></article>;
  };
  const SideBox = ({title,children}) => <div className="sidebox"><h3>{title}</h3><div className="side-links">{children}</div></div>;
  let page;
  if(path==='/') page=<Home />;
  else if(path==='/projects') page=<Projects />;
  else if(path==='/about') page=<About />;
  else if(path==='/contact') page=<Contact />;
  else if(path.startsWith('/projects/')) page=bySlug[path.split('/')[2]]?<Detail p={bySlug[path.split('/')[2]]}/>:<section className="not-found"><div className="eyebrow">404 / ROUTE NOT FOUND</div><h1>That page isn't in this index.</h1><Link to="/projects" className="button">Browse projects →</Link></section>;
  else page=<section className="not-found"><div className="eyebrow">404 / ROUTE NOT FOUND</div><h1>That page isn't in this index.</h1><Link to="/projects" className="button">Browse projects →</Link></section>;
  return <div className="site-shell"><header className="topbar"><Link className="brand" to="/"><span className="brand-mark">S/</span><span>{site.profile.brand}</span></Link><nav aria-label="Main navigation"><Link to="/projects">Projects</Link><Link to="/about">About</Link><Link to="/contact">Contact</Link></nav><span className="availability"><i/> OPEN TO IDEAS</span></header><main>{page}</main><footer><span>© {new Date().getFullYear()} {site.profile.name} · PORTFOLIO WEBSITE</span><nav aria-label="Footer navigation"><Link to="/">Home</Link><Link to="/projects">Projects</Link><Link to="/about">About</Link><Link to="/contact">Contact</Link></nav><a href={site.profile.github} target="_blank" rel="noreferrer">GitHub ↗</a></footer></div>;
}

createRoot(document.getElementById('root')).render(<App />);
