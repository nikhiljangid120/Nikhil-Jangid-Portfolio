import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MessageCircle, Moon, Plus, Sun, FileText, Compass, Sparkles } from 'lucide-react';
import './editorial-portfolio.css';
import VideoLightboxModal from './VideoLightboxModal';

const email = 'nikhiljangid343@gmail.com';
const github = 'https://github.com/nikhiljangid120';
const linkedin = 'https://www.linkedin.com/in/nikhil-jangid-b84360264/';
const askNikhilAI = (question?: string) => window.dispatchEvent(new CustomEvent('portfolio-chat-open', { detail: question }));
const experiments = [
  { title: 'AI Code Analyzer', description: 'An experiment in code feedback and complexity visualisation using Groq and D3.js.', stack: 'Next.js · Groq · D3.js', href: 'https://code-analyzer-f7bq.vercel.app/', repo: 'Code-Analyzer' },
  { title: 'AI Resume Builder', description: 'Resume suggestions, a live preview, and PDF export with Gemini integration.', stack: 'Next.js · Gemini', href: 'https://ai-resume-builder-epbj.vercel.app/', repo: 'AI-Resume-Builder' },
  { title: 'AI Fitness Platform', description: 'An exploration of generated workout and nutrition plans, with Firebase for data.', stack: 'React · Firebase · Gemini', href: 'https://fitness-platform-zeta.vercel.app/', repo: 'Fitness-Platform' },
];
const experiences = [
  { initials: 'W', company: 'Wisflux Tech Labs', role: 'Software Development Engineer Intern', dates: 'Jun to Aug 2026', summary: 'Backend services, transactional booking workflows, and a document Q&A pipeline.', details: 'Worked with NestJS, PostgreSQL and TypeORM in an Nx monorepo. Booking workflows used pessimistic locking to coordinate concurrent requests, with JWT authentication and Swagger documentation. Also worked on PDF ingestion and vector retrieval for document Q&A.', stack: 'NestJS / PostgreSQL / TypeORM / Docker' },
  { initials: 'C', company: 'Celebal Technologies', role: 'Frontend Developer Intern', dates: 'May to Jul 2025', summary: 'Responsive interfaces and REST API integration for a shipment tracking application.', details: 'Built React interfaces with Tailwind CSS, integrated REST APIs, and collaborated through Git and an Agile development workflow.', stack: 'React / Tailwind CSS / REST APIs / Git' },
];

function BrandMark() {
  return <svg className="folio-brand-mark" viewBox="0 0 40 40" fill="none" aria-hidden="true" focusable="false"><path d="M10 29V11L27 29V11" stroke="currentColor" strokeWidth="3.5" strokeLinecap="square" strokeLinejoin="miter" /><path d="M16 11H21" stroke="currentColor" strokeWidth="3.5" /><circle cx="31" cy="8" r="2" fill="currentColor" /></svg>;
}

function ProjectPreview({ title, image, href, domain }: { title: string; image: string; href: string; domain: string }) {
  return <figure className="folio-project-preview">
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title} live project`}>
      <div className="folio-preview-bar"><span className="folio-window-dots" aria-hidden="true"><i /><i /><i /></span><span>{domain}</span><ArrowUpRight size={12} /></div>
      <div className="folio-preview-screen"><img src={image} width="1280" height="800" loading="lazy" decoding="async" alt={`${title}: actual project interface`} /></div>
    </a>
    <figcaption>Actual project interface <span>↗</span></figcaption>
  </figure>;
}

function PortraitCard() {
  const [flipped, setFlipped] = useState(false);
  const frame = useRef<number>();
  useEffect(() => () => { if (frame.current !== undefined) cancelAnimationFrame(frame.current); }, []);
  return <div className="folio-portrait-wrap">
    <button type="button" className="folio-portrait-button" data-flipped={flipped} aria-label={flipped ? "Show Nikhil's photo" : "Turn Nikhil's photo over"} aria-pressed={flipped}
      onClick={() => setFlipped(value => !value)}
      onPointerMove={(event) => {
        if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const card = event.currentTarget;
        const rect = (card.parentElement || card).getBoundingClientRect();
        const x = Math.max(-.5, Math.min(.5, (event.clientX - rect.left) / rect.width - .5));
        const y = Math.max(-.5, Math.min(.5, (event.clientY - rect.top) / rect.height - .5));
        if (frame.current !== undefined) cancelAnimationFrame(frame.current);
        frame.current = requestAnimationFrame(() => {
          card.style.setProperty('--photo-x', `${x * 16}deg`);
          card.style.setProperty('--photo-y', `${y * -12}deg`);
          card.style.setProperty('--shine-x', `${(x + .5) * 100}%`);
          card.style.setProperty('--shine-y', `${(y + .5) * 100}%`);
        });
      }}
      onPointerLeave={(event) => {
        if (frame.current !== undefined) cancelAnimationFrame(frame.current);
        event.currentTarget.style.setProperty('--photo-x', '0deg');
        event.currentTarget.style.setProperty('--photo-y', '0deg');
      }}>
      <span className="folio-photo-inner">
        <span className="folio-photo-front" aria-hidden={flipped}><img src="/nikhil-portrait-dark.webp" width="800" height="800" alt="Nikhil Jangid" className="folio-portrait" fetchPriority="high" /><span className="folio-photo-shine" /></span>
        <span className="folio-photo-back" aria-hidden={!flipped}><span className="folio-photo-initials"><BrandMark /></span><strong>Nikhil Jangid</strong><span>Jaipur, India</span><span className="folio-photo-learning">Learning<br />AI Engineering</span></span>
      </span>
      <span className="folio-photo-caption">{flipped ? 'Back to my photo →' : 'A little more about me →'}</span>
    </button>
  </div>;
}

export default function EditorialPortfolio() {
  const [dark, setDark] = useState(() => { try { return localStorage.getItem('portfolio-editorial-theme') === 'dark'; } catch { return false; } });
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  useEffect(() => { try { localStorage.setItem('portfolio-editorial-theme', dark ? 'dark' : 'light'); } catch { /* Storage can be unavailable in private browsing. */ } }, [dark]);
  useEffect(() => { if (!copied) return; const timer = window.setTimeout(() => setCopied(false), 2400); return () => window.clearTimeout(timer); }, [copied]);
  const copyEmail = async () => { try { await navigator.clipboard.writeText(email); setCopied(true); setCopyError(false); } catch { setCopyError(true); } };
  return <div className="folio" data-theme={dark ? 'dark' : 'light'}>
    {videoSrc && <VideoLightboxModal src={videoSrc} onClose={() => setVideoSrc(null)} />}
    <a className="folio-skip" href="#main-content">Skip to content</a>
    <div className="folio-shell">
      <header id="home" className="folio-header">
        <a className="folio-brand" href="#home" aria-label="Nikhil Jangid, home"><span className="folio-monogram"><BrandMark /></span><span>Nikhil Jangid<span className="folio-brand-sub">Software engineer</span></span></a>
        <nav aria-label="Main navigation"><a href="#projects">Work</a><a href="#timeline">Experience</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
        <button className="folio-theme" type="button" onClick={() => setDark(value => !value)} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}>{dark ? <Sun size={17} /> : <Moon size={17} />}</button>
      </header>

      <main id="main-content">
        <section id="intro" className="folio-intro">
          <div className="folio-intro-meta"><span className="folio-availability"><i /> Open to engineering roles</span><span className="folio-location">Based in Jaipur, India</span></div>
          <div className="folio-intro-body">
            <div className="folio-intro-heading"><p className="folio-eyebrow">Software engineer <span>/ Backend & full stack</span></p><h1>Hi, I'm <em>Nikhil.</em></h1></div>
            <PortraitCard />
          <p className="folio-lead">I build <strong>web apps and the systems behind them.</strong> Most recently: backend APIs, React interfaces, and a way to ask questions of your documents.</p>
          <p className="folio-intro-note">Previously an intern at Wisflux Tech Labs and Celebal Technologies. Now exploring AI Engineering and looking for my first full-time software role.</p>
          <div className="folio-intro-links"><a href="#projects" className="folio-primary">Explore my work <ArrowDown size={15} /></a><a href="/Nikhil%20Jangid_Resume.pdf" target="_blank" rel="noopener noreferrer">Résumé <ArrowUpRight size={14} /></a><a href={github} target="_blank" rel="noopener noreferrer"><Github size={15} /> GitHub</a></div>
          </div>
          <div className="folio-intro-foot"><span><Sparkles size={13} /> Currently learning AI Engineering</span><button type="button" onClick={() => setVideoSrc('/nikhil-showreel.mp4')}>▶ Watch 19-second intro</button></div>
        </section>

        <section id="projects" className="folio-section folio-work-section">
          <div className="folio-section-label"><span>01 / Work</span><p>Selected builds.<br />Real learning.</p></div>
          <div className="folio-section-content">
            <div className="folio-section-top"><h2>A few things I've built.</h2><a href={github} target="_blank" rel="noopener noreferrer">All repositories <ArrowUpRight size={13} /></a></div>
            <p className="folio-section-intro">Two projects to start with. The interface, the implementation, and what I'd work on next.</p>
            <div className="folio-work-grid">
            <article className="folio-work folio-work-featured">
              <div className="folio-work-main">
                <div className="group relative aspect-video w-full overflow-hidden rounded border border-amber-500/20">
                  <video className="w-full aspect-video object-cover block" poster="/rag-poster.webp" src="/rag-demo.mp4" muted autoPlay loop playsInline />
                  <button className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100" onClick={() => setVideoSrc('/rag-demo.mp4')}>
                    <span className="rounded-full bg-amber-500 px-4 py-2 font-mono text-sm text-black">▶ Watch 16s Demo</span>
                  </button>
                </div>
                <div className="folio-work-body"><div className="folio-work-kicker"><span className="folio-project-icon"><FileText size={19} /></span><span>01 / Document search</span><span>Shipped System</span></div><h3>Document Q&A</h3><p>Ask questions about a PDF, with retrieved passages behind the answer. A hands-on project in connecting document search to language models.</p><div className="folio-stack"><span>NestJS</span><span>PostgreSQL</span><span>React</span><span>RAG</span><span>Hybrid Retrieval (pgvector + BM25)</span></div><div className="flex gap-3"><a className="folio-text-link" aria-label="Visit Document Q&A project" href="https://nikhil-rag-chatbot.onrender.com/" target="_blank" rel="noopener noreferrer">Visit the project <ArrowUpRight size={14} /></a><button type="button" className="folio-text-link" onClick={() => setVideoSrc('/rag-demo.mp4')}>▶ Watch 16s Demo</button></div></div>
              </div>
              <details className="folio-case"><summary>Build notes <Plus size={15} /></summary><div className="folio-case-grid"><div><h4>The idea</h4><p>Make a PDF searchable through questions, with retrieved context behind the answer.</p></div><div><h4>The implementation</h4><p>SHA-256 deduplication, sliding-window chunks, MiniLM embeddings, top-five vector retrieval, Hybrid Retrieval (pgvector + BM25), and OpenRouter generation. Docker deployment on Render.</p></div><div><h4>What I'd improve next</h4><p>A repeatable retrieval evaluation set, clearer failure states, and tests for answers that aren't supported by a document.</p></div></div><button type="button" onClick={() => askNikhilAI('Explain the RAG pipeline and its limitations')}>Discuss the architecture with AI <ArrowUpRight size={14} /></button></details>
            </article>
            <article className="folio-work folio-work-secondary">
              <div className="folio-work-main">
                <div className="group relative aspect-video w-full overflow-hidden rounded border border-amber-500/20">
                  <video className="w-full aspect-video object-cover block" poster="/flyeng-poster.webp" src="/flyeng-demo.mp4" muted autoPlay loop playsInline />
                  <button className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100" onClick={() => setVideoSrc('/flyeng-demo.mp4')}>
                    <span className="rounded-full bg-amber-500 px-4 py-2 font-mono text-sm text-black">▶ Watch 18s Demo</span>
                  </button>
                </div>
                <div className="folio-work-body"><div className="folio-work-kicker"><span className="folio-project-icon"><Compass size={19} /></span><span>02 / Career preparation</span><span>Live AI Product</span></div><h3>Flyeng Career</h3><p>A workspace for career preparation, from roadmaps to resume tools and interview practice. An exploration of full-stack product development with AI APIs.</p><div className="folio-stack"><span>Next.js</span><span>TypeScript</span><span>Prisma</span></div><div className="flex gap-3"><a className="folio-text-link" aria-label="Visit Flyeng Career project" href="https://flyeng-career.vercel.app/" target="_blank" rel="noopener noreferrer">Visit the project <ArrowUpRight size={14} /></a><button type="button" className="folio-text-link" onClick={() => setVideoSrc('/flyeng-demo.mp4')}>▶ Watch 18s Demo</button></div></div>
              </div>
              <details className="folio-case"><summary>Build notes <Plus size={15} /></summary><div className="folio-case-grid"><div><h4>The product</h4><p>Roadmaps, resume support, interview preparation, and a portfolio builder.</p></div><div><h4>The stack</h4><p>Next.js and TypeScript, PostgreSQL through Prisma, and AI features integrated through OpenRouter.</p></div><div><h4>What I'd improve next</h4><p>Focus on a smaller set of tools, test the complete user journeys, and measure whether the guidance is useful.</p></div></div></details>
            </article>
            <article className="folio-work folio-work-secondary">
              <div className="folio-work-main">
                <div className="folio-work-body" style={{ width: '100%' }}>
                  <div className="folio-work-kicker"><span className="folio-project-icon"><Sparkles size={19} /></span><span>03 / AI Infrastructure</span><span>Open Source · Local Runtime</span></div>
                  <h3>MCP Gateway</h3>
                  <p>Unified Model Context Protocol gateway routing tool calls, local workspace servers, and schema validation across LLM clients.</p>
                  <div className="folio-stack"><span>TypeScript</span><span>Node.js</span><span>MCP</span><span>Schema Validation</span></div>
                  <div className="flex gap-3">
                    <a className="folio-text-link" aria-label="View MCP Gateway on GitHub" href="https://github.com/nikhiljangid120/team-mcp-gateway" target="_blank" rel="noopener noreferrer">View on GitHub <ArrowUpRight size={14} /></a>
                  </div>
                </div>
              </div>
              <details className="folio-case"><summary>Build notes <Plus size={15} /></summary><div className="folio-case-grid"><div><h4>The idea</h4><p>Provide a clean local gateway for managing and routing Model Context Protocol servers.</p></div><div><h4>The implementation</h4><p>TypeScript runtime, schema validation for tool calls, and structured logging for agent workflows.</p></div><div><h4>What I'd improve next</h4><p>Add hot-reload for local servers and a web dashboard for inspection.</p></div></div></details>
            </article>
            </div>
            <details className="folio-experiments"><summary><span>Earlier experiments <small>03 projects</small></span><Plus size={16} /></summary><div className="folio-experiments-body"><p>Earlier explorations of interfaces and AI APIs. Smaller projects, each with a different problem to work through.</p>{experiments.map(project => <article key={project.title} className="folio-experiment"><div><h3>{project.title}</h3><p>{project.description}</p><span>{project.stack}</span></div><div className="folio-experiment-links"><a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title}`}><ArrowUpRight size={17} /></a><a href={`${github}/${project.repo}`} target="_blank" rel="noopener noreferrer" aria-label={`Source code for ${project.title}`}><Github size={16} /></a></div></article>)}</div></details>
          </div>
        </section>

        <section id="timeline" className="folio-section">
          <div className="folio-section-label"><span>02 / Experience</span></div>
          <div className="folio-section-content">
            <h2>Learning on real teams.</h2>
            <div className="folio-experience-list">{experiences.map(item => <details className="folio-experience" key={item.company}>
              <summary><span className="folio-company-mark">{item.initials}</span><span className="folio-company"><strong>{item.company}</strong><span>{item.role}</span><span className="folio-role-summary">{item.summary}</span></span><span className="folio-dates">{item.dates}</span><Plus size={15} /></summary>
              <div className="folio-experience-body"><p>{item.details}</p><span>{item.stack}</span></div>
            </details>)}</div>
            <p className="folio-small-note">Two completed internships, across backend and frontend engineering.</p>
          </div>
        </section>

        <section id="about" className="folio-section">
          <div className="folio-section-label"><span>03 / About</span></div>
          <div className="folio-section-content">
            <h2>A little beyond the résumé.</h2>
            <div className="folio-about-grid">
              <div className="folio-about-copy"><p>I'm based in Jaipur and graduated in Computer Science & Engineering from Amity University Rajasthan in 2026.</p><p>I'm interested in what happens after you click: how a request moves through an API, how data stays consistent, and how an interface handles the unexpected.</p><p id="approach">I use AI tools in my workflow. I'm also learning to ask better questions of the code: why this approach, what could fail, and how would I test it? The projects here are part of that process.</p>
              </div>
              <aside className="folio-about-facts" aria-label="Education and practice">
                <div className="flex flex-col w-full overflow-hidden rounded-xl border border-amber-500/30">
                  <div className="group relative w-full aspect-video">
                    <video className="w-full aspect-video object-cover block" poster="/showreel-poster.webp" src="/nikhil-showreel.mp4" muted autoPlay loop playsInline />
                    <button className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100" onClick={() => setVideoSrc('/nikhil-showreel.mp4')}>
                      <span className="rounded-full bg-amber-500 px-4 py-2 font-mono text-sm text-black">▶ Watch</span>
                    </button>
                  </div>
                  <div className="flex items-center justify-between px-3.5 py-2.5 text-xs font-mono">
                    <span>00:19 / DEVELOPER INTRO</span>
                    <button type="button" onClick={() => setVideoSrc('/nikhil-showreel.mp4')}>▶ Play</button>
                  </div>
                </div>
                <span className="folio-section-label">The foundation</span><strong>B.Tech, Computer Science</strong><span>Amity University Rajasthan<br />Class of 2026</span><div><strong>8.48</strong><span>CGPA</span></div><a className="folio-text-link" href="https://leetcode.com/u/nikhil_888/" target="_blank" rel="noopener noreferrer">500+ DSA problems <ArrowUpRight size={14} /></a></aside>
            </div>
          </div>
        </section>

        <section id="skills" className="folio-section folio-skills-section"><div className="folio-section-label"><span>04 / Toolkit</span><p>Tools I've<br />worked with.</p></div><div className="folio-section-content"><h2>What I work with.</h2><div className="folio-toolkit">{[['Backend & data', 'NestJS', 'Node.js', 'PostgreSQL', 'TypeORM', 'Prisma'], ['Interfaces', 'React', 'Next.js', 'TypeScript', 'Tailwind CSS'], ['AI workflows', 'RAG', 'LLM APIs', 'OpenRouter', 'Gemini'], ['Development', 'Docker', 'Git', 'REST APIs']].map(([label, ...tools]) => <div key={label}><h3>{label}</h3><ul>{tools.map(tool => <li key={tool}>{tool}</li>)}</ul></div>)}</div><div className="folio-learning"><div className="folio-learning-heading"><div className="folio-learning-label"><Sparkles size={15} /><span>Currently learning</span></div><h3>AI Engineering</h3></div><div className="folio-learning-content"><p>Exploring how to connect models to tools, build useful agents, and evaluate their answers.</p><div className="folio-learning-tools">{['MCP', 'Python', 'LangChain', 'Tool calling', 'RAG evaluation'].map(tool => <span key={tool}>{tool}</span>)}</div></div></div><p className="folio-small-note">From APIs and interfaces to AI workflows. <button type="button" onClick={() => askNikhilAI('What is Nikhil currently learning in AI Engineering?')}>Ask Nikhil's AI for the context <ArrowUpRight size={12} /></button></p></div></section>

        <section id="resume" className="folio-resume"><div><span className="folio-section-label">The concise version</span><h2>Background, in one document.</h2></div><a href="/Nikhil%20Jangid_Resume.pdf" target="_blank" rel="noopener noreferrer">Read my résumé <ArrowUpRight size={16} /></a></section>
        <section id="contact" className="folio-contact">
          <span className="folio-section-label">05 / Say hello</span>
          <h2>Have a role in mind?<br /><em>I'd like to hear about it.</em></h2>
          <p>I'm looking for software engineering, backend, and full-stack opportunities. If my work fits what your team needs, send me a note.</p>
          <div className="folio-contact-actions"><a href={`mailto:${email}`}><Mail size={17} /> {email}<ArrowUpRight size={17} /></a><button type="button" aria-label="Copy email address" onClick={() => void copyEmail()}>{copied ? <Check size={17} /> : <Copy size={16} />}</button></div>
          <span className="folio-copy-status" role="status">{copied ? 'Email address copied.' : copyError ? `Copy unavailable. You can select the address above: ${email}` : ''}</span>
          <div className="folio-contact-socials"><a href={linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={15} /> LinkedIn <ArrowUpRight size={12} /></a><a href={github} target="_blank" rel="noopener noreferrer"><Github size={15} /> GitHub <ArrowUpRight size={12} /></a><button type="button" onClick={() => askNikhilAI()}><MessageCircle size={15} /> Portfolio Guide</button></div>
        </section>
      </main>
    </div>
      <footer className="folio-footer"><div className="folio-shell folio-footer-inner">
        <a href="#home" className="folio-footer-brand" aria-label="Nikhil Jangid, back to top"><BrandMark /><span>© {new Date().getFullYear()} Nikhil Jangid</span></a>
        <nav aria-label="Footer navigation"><a href={github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={11} /></a><a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={11} /></a><a href="#home" aria-label="Back to top">Back to top</a></nav>
      </div></footer>
  </div>;
}