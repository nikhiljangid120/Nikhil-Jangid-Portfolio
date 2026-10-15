import { useState } from 'react';
import { Briefcase, GraduationCap, MapPin, ChevronDown } from 'lucide-react';
import { Reveal, SectionHeading } from './CreativeEffects';

interface TimelineItem {
  year: string;
  title: string;
  organization: string;
  description: string;
  type: 'education' | 'experience' | 'achievement';
  details?: string;
  location?: string;
}

const timelineItems: TimelineItem[] = ([
    {
      year: "2022",
      title: "B.Tech in Computer Science & Engineering",
      organization: "Amity University, Rajasthan",
      description: "Started my B.Tech journey, diving deep into algorithms, data structures, operating systems, computer networks, and web development. Actively built personal projects and contributed to open source.",
      type: "education",
      details: "Coursework: Advanced Data Structures, Operating Systems, Database Management, Computer Networks, and Web Technologies. Participated in coding clubs, hackathons, and academic projects. Solved 400+ DSA problems across LeetCode and GeeksForGeeks throughout the degree.",
      location: "Jaipur, Rajasthan"
    },
    {
      year: "2025",
      title: "Frontend Developer Intern",
      organization: "Celebal Technologies",
      description: "Developed a shipment delivery application using React.js and Tailwind CSS. Integrated REST APIs and implemented responsive interfaces. Collaborated using Git within an Agile development workflow.",
      type: "experience",
      details: "Built a production-grade shipment tracking application with real-time status updates, responsive UI components, and clean REST API integration. Worked in an Agile environment with sprint planning, code reviews, and version-controlled deployments.",
      location: "Jaipur, Rajasthan (Hybrid)"
    },
    {
      year: "2026",
      title: "B.Tech CSE — Graduated",
      organization: "Amity University, Rajasthan",
      description: "Graduated with a CGPA of 8.48. Completed 4 years of Computer Science engineering with hands-on project experience, internships, and a strong foundation in software engineering principles.",
      type: "education",
      details: "Final CGPA: 8.48 (Class XII: 95.87% · Class X: 83.67%). Key achievements during degree: software engineering internships, 400+ DSA problems solved, 4,500+ GitHub contributions, First Prize in college hackathon, and built 4+ full-stack products.",
      location: "Jaipur, Rajasthan"
    },
    {
      year: "2026",
      title: "SDE Intern",
      organization: "Wisflux Tech Labs",
      description: "Built production-grade backend services using NestJS, PostgreSQL, TypeORM, and Docker Compose. Developed an end-to-end RAG document Q&A pipeline with pgvector and OpenRouter, and concurrency-safe booking workflows with modular Nx monorepo architecture.",
      type: "experience",
      details: "Backend Engineering: Developed transactional workflows secured with JWT auth, designed for consistency under concurrent requests using pessimistic locking. Implemented modular NestJS architecture within an Nx monorepo.\n\nAI Engineering: Designed and developed the RAG Chatbot — Document Q&A System (live at nikhil-rag-chatbot.onrender.com): PDF ingestion with SHA-256 deduplication, sliding-window chunking, 384-dim MiniLM vector embeddings with pgvector, and OpenRouter/Llama 3.3 for grounded, source-attributed responses. Deployed on Render with Docker and managed PostgreSQL.",
      location: "Jaipur, Rajasthan"
    }
  ] as TimelineItem[]).reverse();
export default function TimelineSection() {
  const [expanded, setExpanded] = useState<number | null>(0);
  return <section id="timeline" className="creative-section">
    <div className="section-container">
      <SectionHeading number="02" label="Experience & education" title="Learning by building. Growing by shipping." description="The teams, projects, and experiences that shaped how I approach software." />
      <div className="experience-track">
        {timelineItems.map((item, index) => <Reveal key={`${item.organization}-${item.title}`} delay={index * .05} className="experience-row">
          <div className="experience-date"><span className="experience-node" /><span>{item.organization === 'Wisflux Tech Labs' ? 'Jun–Aug 2026' : item.organization === 'Celebal Technologies' ? 'May–Jul 2025' : item.year}</span><span className="text-xs text-muted-foreground">{item.type === 'experience' ? 'Internship' : 'Education'}</span></div>
          <article className="creative-card p-6 md:p-8">
            <div className="mb-4 flex items-start justify-between gap-4"><div><p className="text-sm text-primary">{item.organization}</p><h3 className="mt-2 text-xl font-semibold md:text-2xl">{item.title}</h3></div><div className="creative-icon">{item.type === 'experience' ? <Briefcase size={20} /> : <GraduationCap size={20} />}</div></div>
            <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3"><span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"><MapPin size={13} />{item.location}</span><button type="button" aria-expanded={expanded === index} aria-controls={`experience-${index}`} className="inline-flex items-center gap-2 text-sm text-primary" onClick={() => setExpanded(expanded === index ? null : index)}>{expanded === index ? 'Less detail' : 'Explore the details'}<ChevronDown size={15} className={`transition-transform ${expanded === index ? 'rotate-180' : ''}`} /></button></div>
            <div id={`experience-${index}`} className={`experience-detail ${expanded === index ? 'is-expanded' : ''}`}><div><p className="mt-5 whitespace-pre-line border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">{item.details}</p></div></div>
          </article>
        </Reveal>)}
      </div>
    </div>
  </section>;
}
