import { ArrowUpRight, Code2, Database, Brain, MessageCircle } from 'lucide-react';
import { Reveal, SectionHeading } from './CreativeEffects';

const pillars = [
  { icon: Database, title: 'Build for correctness', text: 'Transactional APIs, consistent data, and backend systems with clear boundaries.' },
  { icon: Brain, title: 'Make AI useful', text: 'Document ingestion, semantic retrieval, and grounded answers that connect AI to real problems.' },
  { icon: Code2, title: 'Care about the details', text: 'Typed interfaces, thoughtful interaction, and software that is understandable to the next developer.' },
];
export default function AboutSection() {
  return <section id="about" className="creative-section">
    <div className="section-container">
      <SectionHeading number="03" label="The person behind the code" title="Curiosity is the starting point." description="I’m Nikhil, a computer science graduate from Jaipur who likes understanding how things work—and then building them better." />
      <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_.9fr]">
        <Reveal className="space-y-6">
          <p className="text-lg leading-relaxed text-muted-foreground">My work spans backend engineering, full-stack development, and practical AI. At Wisflux, I worked with NestJS, PostgreSQL, and Docker on transactional workflows and a document Q&A pipeline. At Celebal, I built responsive React interfaces and integrated REST APIs.</p>
          <p className="text-base leading-relaxed text-muted-foreground">I enjoy the moment when a complex idea becomes something you can actually use. That means thinking about the data model, the edge cases, and the experience on the other side of the screen.</p>
          <button className="portfolio-button border border-primary/30 text-primary" onClick={() => window.dispatchEvent(new CustomEvent('portfolio-chat-open', { detail: 'What kind of engineering work does Nikhil enjoy?' }))}><MessageCircle size={17} /> Get to know me through John <ArrowUpRight size={15} /></button>
          <div className="flex flex-wrap gap-3 text-xs text-muted-foreground"><span className="detail-chip">Jaipur, Rajasthan</span><span className="detail-chip">B.Tech CSE · 2026</span><span className="detail-chip">CGPA · 8.48</span></div>
        </Reveal>
        <div className="space-y-4">{pillars.map(({ icon: Icon, title, text }, index) => <Reveal key={title} delay={index * .07}><div className="creative-card flex gap-4 p-6"><div className="creative-icon"><Icon size={20} /></div><div><h3 className="text-base font-semibold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p></div></div></Reveal>)}</div>
      </div>
    </div>
  </section>;
}
