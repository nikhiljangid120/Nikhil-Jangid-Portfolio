export type Evidence = { id: string; title: string; summary: string; detail: string; stack: string[]; tags: string[]; href: string; section: string };

// Portfolio facts for grounded replies. No visitor or generated data here.
export const evidence: Evidence[] = [
  { id: 'learning', title: 'Currently learning: AI Engineering', summary: 'Exploring MCP, Python, LangChain, tool calling, and RAG evaluation.', detail: 'Nikhil is currently learning AI Engineering, focusing on connecting models to tools with MCP, Python, LangChain, tool calling, and evaluating RAG answers. These are learning interests, not claims of production experience or completed projects using every tool.', stack: ['MCP', 'Python', 'LangChain', 'Tool calling', 'RAG evaluation'], tags: ['learning', 'studying', 'exploring', 'mcp', 'langchain', 'agents'], href: '#skills', section: 'skills' },
  { id: 'approach', title: 'Development approach & project scope', summary: 'AI-assisted development and learning projects.', detail: 'Nikhil uses AI tools while building. His older apps are learning experiments using existing AI models and APIs. The RAG app implements a standard document retrieval and generation workflow. A deployed demo does not establish production scale, independent originality, test coverage, or deep ownership of every implementation detail. A precise breakdown of handwritten versus AI-generated code is not documented. Review the code and ask him to explain or modify a specific part to assess his understanding.', stack: ['AI-assisted development', 'Code review', 'Testing'], tags: ['approach', 'ownership', 'vibe', 'vibecoded', 'assisted', 'generated', 'originality', 'maturity', 'limitations'], href: '#approach', section: 'about' },
  { id: 'rag', title: 'RAG Document Q&A', summary: 'Document intelligence, grounded in retrieved sources.', detail: 'Built with NestJS and React. PDFs are deduplicated with SHA-256 and split with sliding-window chunking. MiniLM produces 384-dimensional embeddings. PostgreSQL with pgvector retrieves the top five relevant chunks. OpenRouter and Llama 3.3 generate grounded, source-attributed answers. Dockerized and deployed on Render.', stack: ['NestJS', 'React', 'PostgreSQL', 'pgvector', 'MiniLM', 'Docker', 'OpenRouter'], tags: ['rag', 'pdf', 'retrieval', 'embeddings', 'ai', 'vector', 'document', 'chunking'], href: 'https://nikhil-rag-chatbot.onrender.com/', section: 'projects' },
  { id: 'flyeng', title: 'Flyeng Career', summary: 'A full-stack platform for career preparation.', detail: 'A Next.js and TypeScript career platform with PostgreSQL and Prisma. It includes personalized roadmaps, resume optimization, interview preparation, a portfolio builder, and AI-assisted career guidance.', stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind CSS'], tags: ['flyeng', 'career', 'roadmap', 'fullstack', 'product', 'placement', 'interview'], href: 'https://flyeng-career.vercel.app/', section: 'projects' },
  { id: 'analyzer', title: 'AI Code Analyzer', summary: 'Code quality and complexity, made visible.', detail: 'A Next.js and TypeScript code assistant using the Groq API and D3.js to analyze code quality and visualize complexity. This project won first prize in a college-level hackathon.', stack: ['Next.js', 'TypeScript', 'Groq', 'D3.js'], tags: ['analyzer', 'code', 'complexity', 'hackathon', 'award', 'refactor', 'visualization'], href: 'https://code-analyzer-f7bq.vercel.app/', section: 'projects' },
  { id: 'resume-builder', title: 'AI Resume Builder', summary: 'Practical AI for better resumes.', detail: 'A Next.js and TypeScript resume builder with Gemini integration, ATS optimization, live preview, professional formatting, and PDF export.', stack: ['Next.js', 'TypeScript', 'Gemini', 'Tailwind CSS'], tags: ['resume', 'builder', 'ats', 'cv', 'preview', 'export'], href: 'https://ai-resume-builder-epbj.vercel.app/', section: 'projects' },
  { id: 'fitness', title: 'AI Fitness Platform', summary: 'Personalized workout and nutrition planning.', detail: 'A Next.js and React platform using Firebase for real-time data sync and Gemini for personalized workout and nutrition plans, with progress tracking dashboards.', stack: ['Next.js', 'React', 'Firebase', 'Gemini', 'Tailwind CSS'], tags: ['fitness', 'workout', 'nutrition', 'health', 'dashboard'], href: 'https://fitness-platform-zeta.vercel.app/', section: 'projects' },
  { id: 'wisflux', title: 'Wisflux · Backend Engineering', summary: 'SDE internship, June–August 2026, completed.', detail: 'At Wisflux Tech Labs, Nikhil built NestJS services in an Nx monorepo with PostgreSQL, TypeORM, and Docker Compose. Transactional booking workflows used pessimistic locking to prevent double-booking, an availability engine, JWT authentication, and Swagger documentation. He also developed the document Q&A pipeline.', stack: ['NestJS', 'PostgreSQL', 'TypeORM', 'Docker', 'JWT', 'Nx'], tags: ['wisflux', 'backend', 'booking', 'concurrency', 'locking', 'transactions', 'internship', 'experience', 'api'], href: '#timeline', section: 'timeline' },
  { id: 'celebal', title: 'Celebal · Frontend Engineering', summary: 'Frontend internship, May–July 2025.', detail: 'At Celebal Technologies, Nikhil developed a responsive shipment tracking application with React and Tailwind CSS, integrated REST APIs, and collaborated with Git in an Agile team.', stack: ['React', 'Tailwind CSS', 'REST APIs', 'Git'], tags: ['celebal', 'frontend', 'shipment', 'tracking', 'responsive', 'internship', 'experience'], href: '#timeline', section: 'timeline' },
  { id: 'education', title: 'Foundation & Practice', summary: 'B.Tech CSE, Amity University Rajasthan, 2026. CGPA 8.48.', detail: 'Computer Science & Engineering graduate, class of 2026, with CGPA 8.48. Solved 400+ data structure and algorithm problems across LeetCode and GeeksforGeeks. First prize in a college-level hackathon and GirlScript Summer of Code contributor.', stack: ['C++', 'Algorithms', 'Data Structures'], tags: ['education', 'degree', 'college', 'amity', 'cgpa', 'dsa', 'algorithms', 'leetcode', 'achievements'], href: '#about', section: 'about' },
];

const aliases: [RegExp, string][] = [
  [/\b(postgres|postgresql)\b/g, 'postgresql database'], [/\b(nextjs|next\.js|next js)\b/g, 'nextjs'],
  [/\b(nestjs|nest\.js|nest js)\b/g, 'nestjs'], [/\b(full[- ]stack)\b/g, 'fullstack'],
  [/\b(front[- ]end)\b/g, 'frontend'], [/\b(back[- ]end)\b/g, 'backend'],
  [/\b(tech|technology|technologies|tools)\b/g, 'stack'], [/\b(resumé|résumé|cv)\b/g, 'resume'],
  [/\b(retreival|retrival)\b/g, 'retrieval'], [/\b(experiance)\b/g, 'experience'],
];
const stop = new Set('a an the is it he his him nikhil jangid does do did what how where why which tell me about can you has have to in for of and with this that please project projects build built explain use uses used'.split(' '));
export function terms(value: string): string[] {
  let text = value.toLowerCase();
  for (const [pattern, replacement] of aliases) text = text.replace(pattern, replacement);
  return [...new Set((text.match(/[a-z0-9+#]+/g) || []).map((token) => token.length > 4 ? token.replace(/(?:ing|s)$/, '') : token).filter((token) => token.length > 1 && !stop.has(token)))];
}
export function retrieveEvidence(query: string, limit = 3): Evidence[] {
  const wanted = terms(query);
  const scored = evidence.map((record) => {
    const tags = terms(`${record.id} ${record.title} ${record.tags.join(' ')}`);
    const stack = terms(record.stack.join(' '));
    const body = terms(record.detail);
    const score = wanted.reduce((sum, term) => sum + (tags.includes(term) ? 5 : stack.includes(term) ? 3 : body.includes(term) ? 1 : 0), wanted.includes(record.id) ? 8 : 0);
    return { record, score };
  });
  return scored.filter(({ score }) => score >= 3).sort((a, b) => b.score - a.score).slice(0, limit).map(({ record }) => record);
}
