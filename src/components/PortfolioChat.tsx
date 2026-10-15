import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { MessageCircle, Send, Sparkles, RotateCcw, ArrowUpRight, Loader2, Copy, Check } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogTrigger } from './ui/dialog';
import { answerPortfolio, suggestedQuestions, type ChatMessage } from '../lib/chat';
import { buildWelcome, FALLBACK_RESPONSES, isResetCommand, type KnowledgeTopic } from '../lib/john';

function MessageText({ text }: { text: string }) {
  return <>{text.split(/(https?:\/\/[^\s<>]+|[\w.+-]+@[\w.-]+\.[a-z]{2,})/gi).map((part, index) => {
    if (/^https?:\/\//i.test(part)) {
      const url = part.replace(/[).,;]+$/, '');
      return <a key={index} href={url} target="_blank" rel="noopener noreferrer" className="chat-link">{url.replace(/^https?:\/\//, '')}</a>;
    }
    if (/^[\w.+-]+@/.test(part)) return <a key={index} className="chat-link" href={`mailto:${part}`}>{part}</a>;
    return <span key={index}>{part.split(/(\*\*[^*]+\*\*)/g).map((piece, i) => piece.startsWith('**') ? <strong key={i}>{piece.slice(2, -2)}</strong> : piece)}</span>;
  })}</>;
}

export default function PortfolioChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [{ role: 'model', text: buildWelcome() }]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState<'local' | 'live'>('local');
  const [detailed, setDetailed] = useState(false);
  const [copiedReply, setCopiedReply] = useState<number | null>(null);
  const [copyFailed, setCopyFailed] = useState(false);
  const [suggestions, setSuggestions] = useState(suggestedQuestions(null));
  const topic = useRef<KnowledgeTopic | null>(null);
  const history = useRef(messages);
  const lock = useRef(false);
  const request = useRef<AbortController | null>(null);
  const log = useRef<HTMLDivElement>(null);
  const latestQuestion = useRef<HTMLDivElement>(null);
  const textarea = useRef<HTMLTextAreaElement>(null);
  const liveUnavailableUntil = useRef(0);

  const reset = useCallback(() => {
    request.current?.abort(); request.current = null; lock.current = false; setBusy(false); topic.current = null;
    history.current = [{ role: 'model', text: buildWelcome() }];
    setMessages(history.current); setInput(''); setCopiedReply(null); setSuggestions(suggestedQuestions(null));
  }, []);

  const send = useCallback(async (value: string) => {
    const query = value.trim().slice(0, 1200);
    if (!query || lock.current) return;
    if (isResetCommand(query)) { reset(); return; }
    lock.current = true; setBusy(true); setInput('');
    const previous = history.current.slice(-10);
    history.current = [...history.current, { role: 'user' as const, text: query }].slice(-32);
    setMessages(history.current);
    const local = answerPortfolio(query, topic.current, previous);
    const controller = new AbortController(); request.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    let reply = local?.text || FALLBACK_RESPONSES[0];
    let sources = local?.sources;
    let replyMode: 'local' | 'live' = 'local';
    try {
      // Straight profile facts are immediate. Synthesis and unfamiliar questions use the server.
      if ((!local || detailed || /compare|fit for|job description|summari[sz]e|explain.*why/i.test(query)) && Date.now() > liveUnavailableUntil.current) {
        const response = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: query, history: previous, detailed }), signal: controller.signal });
        if (response.ok) {
          const data = await response.json();
          if (typeof data.text === 'string' && data.text.trim()) { reply = data.text; replyMode = 'live'; if (Array.isArray(data.sources)) sources = data.sources; }
        } else if (response.status === 503 || response.status === 404) liveUnavailableUntil.current = Date.now() + 60000;
      }
      if (request.current !== controller) return;
      if (local?.topic) topic.current = local.topic;
      setMode(replyMode);
      history.current = [...history.current, { role: 'model' as const, text: reply.replace(/\s*\u2014\s*/g, ', '), sources }].slice(-32);
      setMessages(history.current); setSuggestions(suggestedQuestions(topic.current));
    } catch {
      if (request.current !== controller) return;
      setMode('local');
      history.current = [...history.current, { role: 'model' as const, text: reply.replace(/\s*\u2014\s*/g, ', '), sources }].slice(-32);
      setMessages(history.current); setSuggestions(suggestedQuestions(topic.current));
    } finally {
      clearTimeout(timeout);
      if (request.current === controller) { lock.current = false; setBusy(false); request.current = null; textarea.current?.focus({ preventScroll: true }); }
    }
  }, [reset, detailed]);

  useEffect(() => {
    const show = (event: Event) => { setOpen(true); const prompt = (event as CustomEvent<string>).detail; if (typeof prompt === 'string' && prompt) void send(prompt); };
    window.addEventListener('portfolio-chat-open', show);
    return () => { window.removeEventListener('portfolio-chat-open', show); request.current?.abort(); };
  }, [send]);
  // Anchor the whole turn at its question, so a long answer never hides what was asked.
  useLayoutEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => {
      const container = log.current;
      const message = latestQuestion.current;
      if (container && message) {
        container.scrollTop += message.getBoundingClientRect().top - container.getBoundingClientRect().top - 20;
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [messages, open]);
  useEffect(() => {
    if (copiedReply === null) return;
    const timer = window.setTimeout(() => setCopiedReply(null), 2000);
    return () => window.clearTimeout(timer);
  }, [copiedReply]);
  const copyReply = async (text: string, index: number) => {
    try { await navigator.clipboard.writeText(text); setCopiedReply(index); setCopyFailed(false); }
    catch { setCopyFailed(true); }
  };

  const turnStart = messages.reduce((start, message, index) => message.role === 'user' ? index : start, 0);

  return <Dialog open={open} onOpenChange={setOpen}>
    <DialogTrigger asChild><button type="button" className="chat-launcher" aria-label="Chat with John, Nikhil’s portfolio assistant"><span className="chat-launcher-icon"><MessageCircle size={22} /></span><span className="hidden sm:block">Ask John</span><span className="chat-online" /></button></DialogTrigger>
    <DialogContent className="portfolio-chat p-0 gap-0" onOpenAutoFocus={(event) => { event.preventDefault(); textarea.current?.focus({ preventScroll: true }); }}>
      <div className="chat-header"><div className="chat-avatar">J<span /></div><div><DialogTitle className="text-base">Ask John</DialogTitle><DialogDescription className="mt-1 text-xs">{mode === 'live' ? 'AI assisted · Grounded in portfolio facts' : 'Nikhil’s projects, experience, and a little context'}</DialogDescription></div><button type="button" className="chat-reset" aria-label="Start a new conversation" onClick={reset}><RotateCcw size={16} /></button></div>
      <div className="chat-tools"><button type="button" disabled={busy} onClick={() => void send('Give me a recruiter brief')}>Quick brief</button><button type="button" disabled={busy} onClick={() => void send('Compare Flyeng and RAG')}>Compare work</button><button type="button" onClick={() => { setInput('Is Nikhil a fit for this job description?\n'); textarea.current?.focus({ preventScroll: true }); }}>Match a role</button><button type="button" aria-pressed={detailed} onClick={() => setDetailed(!detailed)}>{detailed ? 'Deep dive' : 'Concise'}</button></div>
      <div ref={log} className="chat-log" role="log" aria-label="Conversation with John" aria-live="polite" aria-relevant="additions">
        {messages.map((message, index) => <div key={index} ref={index === turnStart ? latestQuestion : undefined} className={`chat-message ${message.role === 'user' ? 'from-user' : 'from-john'}`}><div className="chat-message-heading"><p className="chat-speaker">{message.role === 'user' ? 'You' : 'John'}</p>{message.role === 'model' && index > 0 && <button type="button" className="chat-copy" aria-label={copiedReply === index ? 'Reply copied' : 'Copy reply'} onClick={() => void copyReply(message.text, index)}>{copiedReply === index ? <Check size={13} /> : <Copy size={13} />}</button>}</div><div className="whitespace-pre-wrap break-words text-sm leading-relaxed"><MessageText text={message.text} /></div>{message.sources?.length ? <div className="chat-evidence" aria-label="Explore supporting portfolio work">{message.sources.map((source) => <a key={source.id} href={source.href} target={source.href.startsWith('https:') ? '_blank' : undefined} rel="noopener noreferrer" onClick={() => { if (source.href.startsWith('#')) setOpen(false); }}>{source.title}<ArrowUpRight size={12} /></a>)}</div> : null}</div>)}
        {busy && <div className="chat-thinking" role="status"><Loader2 size={14} className="animate-spin" /> Finding the useful details…</div>}
      <div className="chat-suggestions"><p><Sparkles size={12} /> Keep exploring</p><div className="flex flex-wrap gap-2">{suggestions.map((query) => <button type="button" key={query} disabled={busy} onClick={() => void send(query)}>{query}</button>)}</div></div>
      </div>
      <span className="sr-only" role="status">{copiedReply !== null ? 'Reply copied.' : copyFailed ? 'Could not copy. Select the reply text to copy it.' : ''}</span>
      <form className="chat-composer" onSubmit={(event) => { event.preventDefault(); void send(input); }}><label htmlFor="john-message" className="sr-only">Your question for John</label><textarea ref={textarea} id="john-message" value={input} maxLength={1200} rows={2} placeholder="Ask about projects, experience, or a role…" onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); void send(input); } }} /><button type="submit" disabled={busy || !input.trim()} aria-label="Send question"><Send size={17} /></button></form>
      <div className="chat-footnote"><span>Portfolio facts first. AI help when connected.</span><a href="#contact" onClick={() => setOpen(false)} aria-label="Contact Nikhil directly"><ArrowUpRight size={15} /></a></div>
    </DialogContent>
  </Dialog>;
}
