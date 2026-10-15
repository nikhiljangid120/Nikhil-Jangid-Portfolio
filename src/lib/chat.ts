import { findBestTopic, getLocalResponse, isFollowUp, type KnowledgeTopic, type LocalAnswer } from './john';
import { evidence, retrieveEvidence, type Evidence } from './portfolioKnowledge';

export type ChatMessage = { role: 'user' | 'model'; text: string; sources?: LocalAnswer['sources'] };
const aliases: [RegExp, string][] = [[/\brag\b/i, 'RAG chatbot'], [/\bpostgres(?:ql)?\b/i, 'database PostgreSQL'], [/\bfront\s?end\b/i, 'frontend'], [/\bback\s?end\b/i, 'backend'], [/\bwork history\b/i, 'internship experience']];

function legacyAnswer(query: string, previous: KnowledgeTopic | null): LocalAnswer | null {
  if (/\b(passport|aadhaar|bank account|private address|password|medical|religion)\b/i.test(query)) return null;
  let normalized = query.trim().replace(/[’]/g, "'");
  normalized = normalized.replace(/^(hi|hello|hey)[,!\s]+(?=explain|what|how|where|is |tell|compare)/i, '');
  if (/\b(from|based|live|location|city)\b/i.test(normalized) && /\b(pune|jaipur|where|bangalore|bengaluru|mumbai|delhi|pakistan)\b/i.test(normalized)) {
    return { text: 'Nikhil is based in Jaipur, Rajasthan, India. He is open to relocation and remote or hybrid work for the right team.', topic: findBestTopic('nationality') };
  }
  if (/engineering work.*enjoy|what.*enjoy.*build|engineering philosophy/i.test(normalized)) return { text: 'He enjoys turning complex problems into working software: reliable backend APIs, full-stack products, and practical AI. His portfolio includes transactional booking APIs at Wisflux and a PDF question-answering system using embeddings and pgvector retrieval.', topic: findBestTopic('backend') };
  for (const [pattern, replacement] of aliases) normalized = normalized.replace(pattern, replacement);
  if (/\b(compare|difference|versus|vs)\b/i.test(normalized) && /rag/i.test(normalized) && /flyeng|career/i.test(normalized)) {
    return { text: 'Flyeng Career demonstrates full-stack product development: Next.js, PostgreSQL, Prisma, and AI-assisted career features. The RAG chatbot demonstrates backend and AI pipeline depth: PDF ingestion, deduplication, chunking, MiniLM embeddings, pgvector retrieval, and grounded answers.\n\nFor a backend or AI role, start with the RAG system. For full-stack product work, start with Flyeng.', topic: findBestTopic('rag chatbot') };
  }
  if (previous && /^(and |what about |how about )?(it|that|this|its|the same)\b/i.test(normalized)) {
    normalized = `${previous.keywords[0]} ${normalized}`;
  }
  if (previous && /^(yes|sure|okay|go ahead|tell me more|more details|go deeper|why)[.!?\s]*$/i.test(normalized)) {
    if (previous.id === 'rag') return { text: 'Inside the RAG pipeline: PDFs are ingested and deduplicated, then split into chunks. MiniLM converts those chunks into embeddings stored in PostgreSQL with pgvector. A question is embedded and matched against relevant chunks; the language model uses that retrieved context to generate a grounded answer.\n\nThe engineering challenge is retrieval quality: poor chunks or irrelevant matches can produce weak answers even with a capable model. This architecture makes the document context central to the response.', topic: previous };
    return { text: `${previous.responses[0]}${previous.followUps?.[0] ? `\n\n${previous.followUps[0]}` : ''}`, topic: previous };
  }
  const parts = normalized.split(/\?\s+|\s+and\s+(?=what|how|why|tell|is |can )/i).filter(Boolean);
  if (parts.length > 1) {
    const answers = parts.slice(0, 3).map((part) => getLocalResponse(part, previous)).filter((answer): answer is LocalAnswer => Boolean(answer));
    const distinct = answers.filter((answer, index) => answers.findIndex((candidate) => candidate.topic?.id === answer.topic?.id) === index);
    if (distinct.length > 1) return { text: distinct.map((answer) => answer.text).join('\n\n'), topic: distinct.at(-1)!.topic };
  }
  if (previous && isFollowUp(normalized) && !findBestTopic(normalized)) return { text: previous.responses[0], topic: previous };
  return getLocalResponse(normalized, previous);
}

const topicIds: Record<string, string> = { flyeng: 'flyeng', analyzer: 'code-analyzer' };
function grounded(text: string, records: Evidence[]): LocalAnswer {
  const record = records[0];
  return { text, topic: record ? findBestTopic(record.tags[0]) || { id: topicIds[record.id] || record.id, keywords: record.tags, responses: [record.detail] } : null, sources: records };
}
export function answerPortfolio(query: string, previous: KnowledgeTopic | null, history: ChatMessage[] = []): LocalAnswer | null {
  if (/\b(passport|aadhaar|bank account|private address|password|medical|religion)\b/i.test(query)) return null;
  const normalized = query.trim().replace(/^(hi|hello|hey)[,!\s]+(?=explain|what|how|where|is |tell|compare)/i, '');
  if (/currently learning|learning.*(?:ai|engineering|mcp|langchain)|what.*(?:learning|studying|exploring)|\bmcp\b|\blangchain\b/i.test(normalized)) return grounded('Nikhil is currently learning AI Engineering. He’s exploring MCP, Python, LangChain, tool calling, and RAG evaluation to connect models to useful tools and assess their answers. These are his current learning interests; his implemented project experience includes document Q&A with NestJS, PostgreSQL, and RAG.', evidence.filter(item => item.id === 'learning'));
  if (/vibe.?cod|ai[- ]?(assisted|generated)|hand.?written|originality|code ownership|did.*(write|build).*himself/i.test(normalized)) return grounded('Nikhil uses AI tools while building, and his earlier apps are presented as learning experiments. The RAG app follows a standard retrieval-augmented generation architecture. A precise split of handwritten and generated code is not documented, so I cannot claim that every part was independently authored. To assess his understanding, review a specific module and ask him to explain, test, or modify it. Deployment alone does not establish production readiness.', evidence.filter(item => item.id === 'approach'));
  if (/production.?ready|production.?grade|test coverage|evaluation results|load.test|how many (users|customers)/i.test(normalized)) return grounded('The portfolio describes implemented features, demo links, and two completed internships. It does not publish project adoption figures, load-test results, test coverage, or a retrieval evaluation benchmark. I cannot establish production readiness from a deployed demo alone. A code review and reproducible tests would provide stronger evidence.', evidence.filter(item => ['approach', 'rag'].includes(item.id)));
  if (/which project|what project|where should i start|recommend.*project|best project/i.test(normalized)) {
    const frontend = /frontend|interface|react|product|full.?stack/i.test(normalized);
    const records = evidence.filter(item => ['rag', 'flyeng'].includes(item.id)).sort((a, b) => Number(b.id === (frontend ? 'flyeng' : 'rag')) - Number(a.id === (frontend ? 'flyeng' : 'rag')));
    return grounded(frontend
      ? 'Start with Flyeng Career if you’re interested in interfaces and full-stack work. It brings career roadmaps, interview practice, and resume tools into a Next.js app.\n\nFor his backend and AI work, look at Document Q&A next. It covers PDF ingestion, embeddings, and retrieval with NestJS and PostgreSQL. Both are learning projects; the build notes explain their current scope.'
      : 'I’d start with Document Q&A. It’s a concrete example of Nikhil connecting a backend to an AI workflow: a PDF goes in, relevant passages are retrieved, and those passages inform the answer.\n\nIf you’re more interested in product interfaces, try Flyeng Career next. It combines career preparation tools in a full-stack app. Both are learning projects, with build notes to explore.', records);
  }
  const parts = normalized.split(/\?\s+(?=what|how|where|why|is |tell|can )|\s+and\s+(?=what|how|where|why|tell|is |can )/i).filter(Boolean);
  if (parts.length > 1) {
    const results = parts.slice(0, 3).map((part) => answerPortfolio(part, previous, history));
    const known = results.filter((item): item is LocalAnswer => Boolean(item));
    if (known.length) return { text: known.map((item) => item.text).join('\n\n') + (known.length < results.length ? '\n\nOne part of that question is not documented in his portfolio. I can help clarify it, or you can ask Nikhil directly.' : ''), topic: known.at(-1)!.topic, sources: [...new Map(known.flatMap((item) => item.sources || []).map((item) => [item.id, item])).values()] };
  }
  if (/\b(recruiter|professional|quick|30.second)\b.*\b(brief|summary|overview|intro)|summari[sz]e.*(profile|nikhil|background)/i.test(normalized)) return grounded('Nikhil Jangid is a Jaipur-based B.Tech CSE graduate (2026, CGPA 8.48), focused on backend, full-stack, and practical AI engineering. He completed internships at Wisflux Tech Labs and Celebal Technologies. His strongest evidence is transactional NestJS/PostgreSQL work and a deployed RAG document Q&A pipeline. He has five deployed projects and 400+ DSA problems solved.\n\nHe is open to software engineering roles. Contact: nikhiljangid343@gmail.com.', evidence.filter((item) => ['wisflux', 'rag', 'education'].includes(item.id)));
  const contextQuestion = /\b(it|its|that|this|these|those|them|more|deeper|limitations|tradeoffs|trade-offs)\b/i.test(normalized);
  const previousRecord = evidence.find((item) => item.id === previous?.id || topicIds[item.id] === previous?.id);
  if (previousRecord && /^(?:can you |please )?(?:make (?:it|that) |keep (?:it|that) )?(?:shorter|simpler|brief|concise|summari[sz]e (?:it|that)|in (?:one|a) sentence)[.!?\s]*$/i.test(normalized)) {
    return grounded(`${previousRecord.title}: ${previousRecord.summary}`, [previousRecord]);
  }
  let records = retrieveEvidence(normalized);
  if (contextQuestion && previousRecord && !/rag|flyeng|wisflux|celebal|fitness|analyzer|resume builder/i.test(normalized)) records = [previousRecord];
  if (/compare|versus|\bvs\b|difference|which.*better/i.test(normalized)) {
    const explicit = evidence.filter((item) => new RegExp(`\\b${item.id === 'analyzer' ? 'analyzer' : item.id === 'resume-builder' ? 'resume builder' : item.id}\\b`, 'i').test(normalized));
    const earlier = history.filter((item) => item.role === 'user').slice(-4).flatMap((item) => retrieveEvidence(item.text, 1));
    const compared = [...new Map([...explicit, ...earlier, ...(previousRecord ? [previousRecord] : []), ...records].map((item) => [item.id, item])).values()].slice(0, 2);
    if (compared.length === 2) return grounded(`${compared[0].title}: ${compared[0].detail}\n\n${compared[1].title}: ${compared[1].detail}\n\nFor backend or retrieval-heavy AI work, the RAG system and Wisflux work are the strongest starting points. For product and interface work, Flyeng Career shows a broader full-stack feature set. The portfolio does not document comparative performance benchmarks.`, compared);
  }
  if (/fit.*role|fit for|job description|match.*role|hiring.*backend|hire.*(backend|full.stack)/i.test(normalized)) {
    const relevant = evidence.filter((item) => /frontend|react developer|ui role/i.test(normalized) ? ['celebal', 'flyeng'].includes(item.id) : ['wisflux', 'rag', 'flyeng'].includes(item.id));
    const requested = ['Kubernetes', 'Kafka', 'AWS', 'Azure', 'Go', 'Rust', 'Java', 'Spring', 'Terraform'].filter((skill) => new RegExp(`\\b${skill}\\b`, 'i').test(normalized));
    return grounded(`Documented fit:\n${relevant.map((item) => `• ${item.title}: ${item.summary} ${item.stack.slice(0, 4).join(', ')}.`).join('\n')}\n\n${requested.length ? `Not established by this portfolio: ${requested.join(', ')}. ` : ''}He is early-career, with two completed internships; senior-level tenure, team leadership, large-scale traffic, and production performance metrics are not documented. A technical interview and code review would establish the remaining fit.`, relevant);
  }
  if (records.length && /stack|technolog|framework|database|language|tools|built with|uses?\b/i.test(normalized)) return grounded(`${records[0].title} uses ${records[0].stack.join(', ')}.\n\n${records[0].detail}`, records.slice(0, 1));
  if (records.length && /limitations|trade.?offs|weakness|improve|risk|challenge/i.test(normalized)) return grounded(`${records[0].title}: ${records[0].summary}\n\n${/pipeline|architecture|how.*work/i.test(normalized) ? `${records[0].detail}\n\n` : ''}${records[0].id === 'rag' ? 'Engineering trade-offs to examine: chunk size affects context quality, embedding similarity can retrieve irrelevant text, and a language model can still produce unsupported claims. Source attribution and retrieval evaluation help assess those risks.' : 'Engineering questions to examine include error handling, automated tests, data integrity, accessibility, and deployment observability.'}\n\nThese are architectural considerations, not verified failures of his project. The portfolio does not publish benchmark results, test coverage, or traffic figures.`, records.slice(0, 1));
  if (records.length && /source code|repository|\brepo\b|github/i.test(normalized)) {
    const repositories: Record<string, string> = { analyzer: 'Code-Analyzer', 'resume-builder': 'AI-Resume-Builder', fitness: 'Fitness-Platform' };
    return grounded(records.map((item) => repositories[item.id] ? `${item.title} source: https://github.com/nikhiljangid120/${repositories[item.id]}` : `${item.title}: a dedicated public source repository is not documented here. Ask Nikhil for it; the project page is a demo, not a source repository.`).join('\n\n'), records);
  }
  if (records.length && /link|visit|demo|open|deployed|hosted/i.test(normalized)) return grounded(records.map((item) => `${item.title}\n${item.href.startsWith('https:') ? item.href : item.detail}`).join('\n\n'), records);
  if (records.length && /explain|tell|how|pipeline|architecture|more|deeper|what.*(rag|flyeng|analyzer|fitness|wisflux|celebal)/i.test(normalized)) return grounded(records.map((item) => `${item.title}\n${item.detail}`).join('\n\n'), records.slice(0, contextQuestion ? 1 : 2));
  const result = legacyAnswer(normalized, previous);
  if (result) return { ...result, sources: records.length ? records : previousRecord && isFollowUp(normalized) ? [previousRecord] : undefined };
  return records.length ? grounded(records[0].detail, records.slice(0, 1)) : null;
}

export function suggestedQuestions(topic: KnowledgeTopic | null): string[] {
  if (!topic) return ['Which project should I explore?', 'What is his experience?', 'How do I contact Nikhil?'];
  if (/rag|ai|backend|database/.test(topic.id)) return ['Explain the retrieval pipeline', 'Tell me about his backend experience', 'Show me the project links'];
  if (/experience|wisflux|celebal/.test(topic.id)) return ['What did he build at Wisflux?', 'What is his tech stack?', 'Is he available for a role?'];
  if (/contact|hire|availability|fit/.test(topic.id)) return ['Why is he a fit for backend roles?', 'Where can I download his résumé?', 'Which project should I explore?'];
  return ['Tell me more', 'Explain the RAG pipeline', 'How do I contact Nikhil?'];
}
