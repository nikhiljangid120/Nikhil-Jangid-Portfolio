import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight, Search } from 'lucide-react';
const links = [['home', 'Home'], ['projects', 'Work'], ['timeline', 'Experience'], ['about', 'About'], ['skills', 'Skills'], ['resume', 'Résumé']];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    let scheduled = false;
    const update = () => { scheduled = false; setScrolled(window.scrollY > 24); let current = 'home'; for (const [id] of [...links, ['contact', 'Contact']]) { if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 180) current = id; } setActive(current); };
    const scroll = () => { if (!scheduled) { scheduled = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', scroll, { passive: true }); update();
    return () => window.removeEventListener('scroll', scroll);
  }, []);
  useEffect(() => {
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, []);
  return <header className={`creative-nav ${scrolled ? 'is-scrolled' : ''}`}>
    <div className="nav-shell">
      <a href="#home" className="nav-brand" onClick={() => setOpen(false)}>Nikhil<span> Jangid.</span></a>
      <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">{links.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} className={`nav-link ${active === id ? 'active text-primary' : 'text-muted-foreground'}`}>{label}</a>)}</nav>
      <a href="#contact" className="nav-contact hidden sm:inline-flex">Let’s talk <ArrowUpRight size={15} /></a>
      <button type="button" className="p-2 text-muted-foreground hover:text-primary" aria-label="Search portfolio (Control or Command K)" onClick={() => window.dispatchEvent(new Event('portfolio-search-open'))}><Search size={19} /></button>
      <button type="button" className="lg:hidden p-2 text-foreground" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
    </div>
    {open && <nav id="mobile-navigation" className="mobile-navigation lg:hidden" aria-label="Mobile navigation">{[...links, ['contact', 'Contact']].map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>{label}<ArrowUpRight size={15} /></a>)}</nav>}
  </header>;
}
