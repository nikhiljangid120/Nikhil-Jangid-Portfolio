import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, MapPin, MessageCircle } from 'lucide-react';
import InteractiveAvatar from './InteractiveAvatar';
import { Reveal } from './CreativeEffects';

const HeroSection = () => (
  <section id="home" className="hero-refresh relative overflow-hidden bg-background">
    <div className="section-container relative z-10 pt-32 pb-16 md:pt-40 md:pb-24">
      <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <Reveal>
          <p className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Open to software engineering roles
          </p>
          <p className="mb-3 font-mono text-sm text-muted-foreground">Hi, I’m Nikhil Jangid.</p>
          <h1 className="hero-title max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
            Thoughtful code.<br /><span className="gradient-ink">Useful software.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Software Engineer focused on backend systems, full-stack applications, and practical AI.
            From transactional APIs to document Q&A, I turn complex problems into working software.
          </p>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground">
            B.Tech CSE graduate · Previously SDE Intern at <span className="text-foreground">Wisflux Tech Labs</span> · Jun–Aug 2026
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="portfolio-button bg-primary text-primary-foreground">Explore my work <ArrowUpRight size={17} /></a>
            <a href="/Nikhil%20Jangid_Resume.pdf" download className="portfolio-button border border-border bg-card text-foreground"><Download size={16} /> Download résumé</a>
            <button type="button" className="portfolio-button text-muted-foreground" onClick={() => window.dispatchEvent(new CustomEvent('portfolio-chat-open'))}><MessageCircle size={16} /> Ask Nikhil's AI</button>
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
            <a href="https://github.com/nikhiljangid120" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-primary"><Github size={16} /> GitHub</a>
            <a href="https://www.linkedin.com/in/nikhil-jangid-b84360264/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-primary"><Linkedin size={16} /> LinkedIn</a>
            <span className="inline-flex items-center gap-1.5"><MapPin size={14} /> Jaipur, India</span>
          </div>
        </Reveal>
        <Reveal delay={.12}><InteractiveAvatar /></Reveal>
      </div>
      <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-border/70 pt-7 md:mt-20">
        <div className="flex flex-wrap gap-x-8 gap-y-4">
          {[['5', 'deployed projects'], ['2', 'internships'], ['400+', 'DSA problems']].map(([value, label]) => (
            <div key={label} className="flex items-baseline gap-2"><span className="text-xl font-semibold text-foreground">{value}</span><span className="text-xs text-muted-foreground">{label}</span></div>
          ))}
        </div>
        <a href="#projects" className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-primary">A closer look at my work <ArrowDown size={14} /></a>
      </div>
    </div>
  </section>
);

export default HeroSection;
