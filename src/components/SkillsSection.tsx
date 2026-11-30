import { useState } from 'react';
import { Zap, Server, Globe, Database, Brain, Wrench, Sparkles } from 'lucide-react';
import { Reveal, SectionHeading } from './CreativeEffects';

interface SkillCategory {
  id: string;
  label: string;
  icon: React.ReactNode;
  tileClass: string;
  span: string;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    id: 'backend',
    label: 'Backend',
    icon: <Server className="w-4 h-4" />,
    tileClass: 'bg-primary/10 text-primary',
    span: 'lg:col-span-2',
    skills: ['Node.js', 'Express.js', 'NestJS', 'REST APIs', 'JWT Auth', 'Swagger', 'TypeORM', 'Prisma', 'Nx Monorepo'],
  },
  {
    id: 'languages',
    label: 'Languages',
    icon: <Zap className="w-4 h-4" />,
    tileClass: 'bg-primary/10 text-primary',
    span: '',
    skills: ['JavaScript', 'TypeScript', 'C++', 'Python', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    icon: <Globe className="w-4 h-4" />,
    tileClass: 'bg-secondary/10 text-secondary',
    span: '',
    skills: ['React.js', 'Next.js', 'Tailwind CSS', 'Zustand', 'Framer Motion', 'Bootstrap'],
  },
  {
    id: 'ai',
    label: 'AI Engineering',
    icon: <Brain className="w-4 h-4" />,
    tileClass: 'bg-secondary/10 text-secondary',
    span: 'lg:col-span-2',
    skills: ['RAG', 'LangChain', 'MCP', 'OpenRouter', 'Gemini API', 'Groq API', 'Llama Models', 'Prompt Engineering', 'Vector Embeddings', 'Semantic Search', 'LLM Orchestration', 'PDF Processing'],
  },
  {
    id: 'databases',
    label: 'Databases',
    icon: <Database className="w-4 h-4" />,
    tileClass: 'bg-accent/10 text-accent',
    span: '',
    skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'SQLite', 'pgvector', 'Firebase', 'Supabase'],
  },
  {
    id: 'devops',
    label: 'DevOps & Tools',
    icon: <Wrench className="w-4 h-4" />,
    tileClass: 'bg-accent/10 text-accent',
    span: '',
    skills: ['Docker', 'Docker Compose', 'Git', 'GitHub', 'Postman', 'Vercel', 'VS Code', 'Cursor'],
  },
];

const exploringSkills = ['Claude Code', 'Antigravity', 'AI Agents'];

export default function SkillsSection() {
  const [selected, setSelected] = useState('all');
  const visible = selected === 'all' ? skillCategories : skillCategories.filter((category) => category.id === selected);
  return <section id="skills" className="creative-section">
    <div className="section-container">
      <SectionHeading number="04" label="Tools of the trade" title="A toolkit with a purpose." description="The technologies I use to move from an idea to a working product. Explore a discipline to see the details." />
      <div className="mb-8 flex flex-wrap gap-2" aria-label="Explore technical skills">{[{ id: 'all', label: 'The full picture' }, ...skillCategories].map(({ id, label }) => <button key={id} type="button" aria-pressed={selected === id} onClick={() => setSelected(id)} className={`filter-chip ${selected === id ? 'is-active' : ''}`}>{label}</button>)}</div>
      <p className="mb-5 text-xs text-muted-foreground">Tap a technology to ask the AI portfolio guide where it appears in my work.</p>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((category, index) => <Reveal key={category.id} delay={index * .035} className={selected === 'all' ? category.span : 'md:col-span-2 lg:col-span-3'}><article className="creative-card h-full p-6 md:p-7"><div className="mb-6 flex items-center gap-3"><span className={`creative-icon ${category.tileClass}`}>{category.icon}</span><h3 className="text-lg font-semibold">{category.label}</h3><span className="ml-auto font-mono text-xs text-muted-foreground">0{index + 1}</span></div><div className="flex flex-wrap gap-2">{category.skills.map((skill) => <button key={skill} type="button" className="skill-token" onClick={() => window.dispatchEvent(new CustomEvent('portfolio-chat-open', { detail: `Where does Nikhil use ${skill}?` }))}>{skill}</button>)}</div></article></Reveal>)}
      </div>
      <Reveal className="mt-6"><div className="flex flex-wrap items-center gap-3 rounded-2xl border border-dashed border-secondary/25 bg-secondary/5 p-5"><Sparkles size={18} className="text-secondary" /><span className="text-sm text-muted-foreground">Always exploring</span>{exploringSkills.map((skill) => <span key={skill} className="text-sm text-secondary">{skill}</span>)}</div></Reveal>
    </div>
  </section>;
}
