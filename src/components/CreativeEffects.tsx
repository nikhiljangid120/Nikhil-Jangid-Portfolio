import { useRef, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.08 });
  const reduced = useReducedMotion();
  return <motion.div ref={ref} className={className} initial={reduced ? false : { opacity: 0, y: 10 }} animate={visible || reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }} transition={{ duration: 0.35, delay: reduced ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

export function SectionHeading({ number, label, title, description }: { number: string; label: string; title: string; description?: string }) {
  return <Reveal className="section-heading"><p className="section-eyebrow"><span>{number}</span> {label}</p><h2>{title}</h2>{description && <p className="section-description">{description}</p>}</Reveal>;
}

