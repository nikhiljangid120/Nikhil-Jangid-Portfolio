import { useState } from 'react';
import { ArrowUpRight, Github, ChevronDown } from 'lucide-react';
import { Reveal, SectionHeading } from './CreativeEffects';

interface Project {
  id: string;
  title: string;
  flagship?: boolean;
  status: 'live' | 'in-progress';
  category: 'AI' | 'Backend' | 'Full-Stack';
  overview: string;
  problem: string;
  solution: string;
  highlights: string[];
  tech: string[];
  image?: string;
  githubUrl?: string;
  liveUrl?: string;
  architecture?: string;
}

type StatusFilter = 'all' | 'live' | 'in-progress';
type CategoryFilter = 'All' | 'AI' | 'Backend' | 'Full-Stack';

const projects: Project[] = [
  {
    id: 'flyeng-career',
    title: 'Flyeng Career',
    flagship: true,
    status: 'live',
    category: 'Full-Stack',
    overview: 'AI-powered career development platform helping aspiring software engineers prepare for placements through personalized roadmaps, portfolio building, interview preparation, resume enhancement, and AI-assisted career guidance.',
    problem: 'Students lack a unified platform that combines AI-driven career guidance, portfolio building, and interview preparation in one experience.',
    solution: 'Built a comprehensive platform with AI/LLM integration, structured learning paths, resume optimization, and progress tracking — all within a production-grade Next.js + PostgreSQL architecture.',
    highlights: ['AI Career Guidance', 'Portfolio Builder', 'Resume Optimization', 'Learning Roadmaps', 'Interview Preparation', 'Progress Tracking'],
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'AI/LLM'],
    image: '/FlyEng.png',

    liveUrl: 'https://flyeng-career.vercel.app/',
    architecture: 'Next.js App Router with server components, PostgreSQL database via Prisma ORM, AI integration through OpenRouter API',
  },
  {
    id: 'rag-chatbot',
    title: 'RAG Chatbot — Document Q&A System',
    status: 'live',
    category: 'AI',
    overview: 'Production RAG pipeline for querying PDF documents: SHA-256 deduplicated ingestion, sliding-window chunking, 384-dim MiniLM embeddings, top-5 pgvector similarity search, and grounded answers generated through OpenRouter/Llama 3.3 — deployed on Render.',
    problem: 'Large document collections are difficult to query efficiently — keyword search misses semantic meaning, and LLM answers need grounded sources to be trustworthy.',
    solution: 'Built an end-to-end RAG document Q&A system: PDF ingestion with SHA-256 deduplication → sliding-window chunking → 384-dim MiniLM embeddings stored in pgvector → top-5 semantic retrieval → grounded Llama 3.3 responses with source attribution via OpenRouter.',
    highlights: ['SHA-256 Deduplication', 'Sliding-Window Chunking', '384-dim MiniLM Embeddings', 'Top-5 pgvector Search', 'OpenRouter + Llama 3.3', 'Dockerized & Deployed on Render'],
    tech: ['NestJS', 'React', 'PostgreSQL', 'pgvector', 'MiniLM', 'OpenRouter', 'Docker'],
    image: '/RAG-Chatbot.png',

    liveUrl: 'https://nikhil-rag-chatbot.onrender.com/',
    architecture: 'Containerized full-stack app on Render with managed PostgreSQL: NestJS ingestion service (SHA-256 dedup, chunking, MiniLM embeddings), pgvector-backed retrieval with top-5 similarity search, OpenRouter/Llama 3.3 generation with source attribution',
  },
  {
    id: 'ai-resume',
    title: 'AI Resume Builder',
    status: 'live',
    category: 'AI',
    overview: 'AI-powered resume builder with ATS optimization, real-time suggestions, and professional formatting using Gemini API.',
    problem: 'Job seekers struggle to format ATS-friendly resumes that pass automated screening systems.',
    solution: 'Integrated Gemini API for context-aware resume suggestions, ATS score analysis, and content optimization with live preview.',
    highlights: ['ATS Optimization', 'Gemini API Integration', 'Live Preview', 'Multiple Templates', 'PDF Export'],
    tech: ['Next.js', 'TypeScript', 'Gemini API', 'Tailwind CSS'],
    image: '/Resume.jpeg',
    githubUrl: 'https://github.com/nikhiljangid120/AI-Resume-Builder',
    liveUrl: 'https://ai-resume-builder-epbj.vercel.app/',
    architecture: 'Next.js with server actions, Gemini 1.5 Flash for AI suggestions, client-side PDF generation',
  },
  {
    id: 'ai-code-analyzer',
    title: 'AI Code Analyzer',
    status: 'live',
    category: 'AI',
    overview: 'AI coding assistant that detects time/space complexity and suggests refactoring using the Groq API — first prize winner at a college-level hackathon.',
    problem: 'Developers need quick, actionable feedback on code quality without setting up heavyweight analysis tools.',
    solution: 'Built a browser-based analyzer using Groq API with Llama for fast inference, D3.js for complexity visualization, and structured output parsing.',
    highlights: ['Code Quality Metrics', 'Complexity Visualization', 'Groq API', 'D3.js Charts', 'Multi-Language Support'],
    tech: ['Next.js', 'TypeScript', 'Groq API', 'D3.js'],
    image: '/Analyzer.png',
    githubUrl: 'https://github.com/nikhiljangid120/Code-Analyzer',
    liveUrl: 'https://code-analyzer-f7bq.vercel.app/',
    architecture: 'Next.js frontend with Groq API for ultra-fast LLM inference, D3.js for interactive visualizations',
  },
  {
    id: 'ai-fitness',
    title: 'AI Fitness Platform',
    status: 'live',
    category: 'AI',
    overview: 'AI-powered fitness and nutrition planning platform with personalized workout plans, nutrition tracking, and health recommendations.',
    problem: 'Generic fitness apps don\'t adapt to individual body composition, goals, or dietary preferences.',
    solution: 'Integrated Firebase for real-time data sync, Gemini API for personalized plan generation, and comprehensive progress tracking dashboards.',
    highlights: ['Personalized Workout Plans', 'Nutrition Tracking', 'AI Recommendations', 'Progress Dashboard', 'Firebase Sync'],
    tech: ['Next.js', 'React', 'Firebase', 'Gemini API', 'Tailwind CSS'],
    image: '/Fitness.png',
    githubUrl: 'https://github.com/nikhiljangid120/Fitness-Platform',
    liveUrl: 'https://fitness-platform-zeta.vercel.app/',
    architecture: 'Next.js with Firebase Realtime Database, Gemini API for AI recommendations, responsive dashboard UI',
  },
];

const ProjectCard = ({ project, featured = false }: { project: Project; featured?: boolean }) => {
  const [expanded, setExpanded] = useState(false);
  return (
    <article className={`project-refresh group overflow-hidden rounded-2xl border border-border bg-card/50 ${featured ? 'featured-project md:grid md:grid-cols-2' : 'flex flex-col'}`}>
      <div className={`relative overflow-hidden bg-muted/30 ${featured ? 'min-h-56' : 'h-48'}`}>
        <img src={project.image} alt={`${project.title} application screenshot`} loading="lazy" width="800" height="450" className="h-full w-full object-cover" />
        <div className="absolute left-4 top-4 flex gap-2"><span className="rounded-full border border-white/15 bg-background/90 px-3 py-1 text-xs text-primary">{project.category}</span><span className="rounded-full border border-white/15 bg-background/90 px-3 py-1 text-xs text-foreground">Deployed</span></div>
      </div>
      <div className="flex flex-col p-6 md:p-8">
        <p className="mb-3 text-[11px] font-mono uppercase tracking-widest text-primary">{featured ? 'Selected work' : 'More work'}</p>
        <h3 className="text-xl font-semibold md:text-2xl">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.overview}</p>
        {featured && <div className="mt-5 border-l-2 border-primary/40 pl-4"><p className="text-xs font-semibold text-foreground">Engineering focus</p><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{project.architecture}</p></div>}
        <div className="mt-5 flex flex-wrap gap-2">{project.tech.map((tech) => <span key={tech} className="rounded-md border border-border px-2 py-1 text-[11px] text-muted-foreground">{tech}</span>)}</div>
        <div className="mt-6 flex flex-wrap items-center gap-5">
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">Visit project <ArrowUpRight size={15} /><span className="sr-only">: {project.title}</span></a>
          {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"><Github size={15} /> Source<span className="sr-only"> for {project.title}</span></a>}
          <button type="button" aria-expanded={expanded} aria-controls={`details-${project.id}`} onClick={() => setExpanded(!expanded)} className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">{expanded ? 'Close details' : 'How I built it'}<ChevronDown size={14} className={expanded ? 'rotate-180' : ''} /></button>
        </div>
        {expanded && <div id={`details-${project.id}`} className="mt-5 space-y-4 border-t border-border pt-5">
          {[['The problem', project.problem], ['My approach', project.solution], ...(!featured ? [['Architecture', project.architecture]] : [])].map(([label, description]) => <div key={label}><h4 className="text-xs font-semibold text-foreground">{label}</h4><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p></div>)}
        </div>}
      </div>
    </article>
  );
};

export default function ProjectsSection() {
  const [category, setCategory] = useState<CategoryFilter>('All');
  const filtered = projects.filter((project) => category === 'All' || project.category === category);
  const featured = filtered.filter((project) => project.flagship || project.id === 'rag-chatbot');
  const more = filtered.filter((project) => !project.flagship && project.id !== 'rag-chatbot');
  return (
    <section id="projects" className="border-t border-border/60 bg-background py-20">
      <div className="section-container">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading number="01" label="Selected work" title="Selected projects." description="Practical applications, and the decisions behind them." />
          <a href="https://github.com/nikhiljangid120" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"><Github size={16} /> All repositories <ArrowUpRight size={14} /></a>
        </div>
        <div className="mb-8 flex flex-wrap gap-2" aria-label="Filter projects by category">
          {(['All', 'AI', 'Full-Stack'] as CategoryFilter[]).map((value) => <button key={value} type="button" aria-pressed={category === value} onClick={() => setCategory(value)} className={`rounded-full border px-4 py-2 text-sm transition-colors ${category === value ? 'border-primary/40 bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:text-foreground'}`}>{value === 'All' ? 'All projects' : value}</button>)}
        </div>
        <div className="space-y-6">{featured.map((project) => <Reveal key={project.id}><ProjectCard project={project} featured /></Reveal>)}</div>
        {more.length > 0 && <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">{more.map((project, index) => <Reveal key={project.id} delay={index * .04}><ProjectCard project={project} /></Reveal>)}</div>}
      </div>
    </section>
  );
}
