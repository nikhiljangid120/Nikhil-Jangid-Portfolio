import { useState, useRef } from 'react';

import { Send, Mail, Phone, MapPin, Github, Linkedin, CheckCircle } from 'lucide-react';
import { Reveal } from './CreativeEffects';
import { toast } from '@/components/ui/use-toast';
import confetti from 'canvas-confetti';

const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

const ContactSection = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const formRef = useRef(null);
  const sectionRef = useRef(null);
  const successButtonRef = useRef(null);


  const triggerConfetti = () => {
    if (successButtonRef.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const rect = successButtonRef.current.getBoundingClientRect();
      const x = rect.x + rect.width / 2;
      const y = rect.y + rect.height / 2;

      confetti({
        particleCount: 36,
        spread: 45,
        origin: {
          x: x / window.innerWidth,
          y: y / window.innerHeight
        },
        colors: ['#26ebda', '#b392f0', '#ffffff'],
        zIndex: 1000,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !email || !message) {
      toast({
        title: 'Missing Information',
        description: 'Please fill out all fields.',
        variant: 'destructive',
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast({
        title: 'Invalid Email',
        description: 'Please enter a valid email address.',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      if (!WEB3FORMS_ACCESS_KEY) {
        const subject = `Portfolio message from ${name}`;
        const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
        window.location.href = `mailto:nikhiljangid343@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        toast({
          title: 'Email Composer Opened',
          description: 'Review the message in your email app, then send it to reach Nikhil.',
        });
        return;
      }

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Portfolio message from ${name}`,
          from_name: name,
          name,
          email,
          message,
        }),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Message delivery failed.');
      }

      setIsSuccess(true);
      setTimeout(triggerConfetti, 0);
      setTimeout(() => {
        setIsSuccess(false);
        setName('');
        setEmail('');
        setMessage('');
      }, 3000);

      toast({
        title: 'Message Sent',
        description: "Thanks for reaching out! Nikhil will get back to you soon.",
      });
    } catch (error) {
      console.error('Contact form error:', error);
      toast({
        title: 'Message Not Sent',
        description: 'Please try again or email nikhiljangid343@gmail.com directly.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return <section id="contact" ref={sectionRef} className="creative-section contact-finale">
    <div className="section-container grid items-start gap-10 lg:grid-cols-2">
      <Reveal><p className="section-eyebrow"><span>06</span> Start a conversation</p><h2 className="contact-title">Good things start with <span className="text-primary">a hello.</span></h2><p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">Have a role in mind, a project to discuss, or just a question? I’d love to hear from you.</p><a href="mailto:nikhiljangid343@gmail.com" className="contact-email mt-8 inline-flex items-center gap-3 text-lg text-foreground transition-colors hover:text-primary"><Mail size={20} /> nikhiljangid343@gmail.com</a><div className="mt-6 flex gap-4"><a href="https://github.com/nikhiljangid120" target="_blank" rel="noopener noreferrer" className="social-orbit" aria-label="Nikhil on GitHub"><Github size={21} /></a><a href="https://www.linkedin.com/in/nikhil-jangid-b84360264/" target="_blank" rel="noopener noreferrer" className="social-orbit" aria-label="Nikhil on LinkedIn"><Linkedin size={21} /></a><a href="tel:+918058803339" className="social-orbit" aria-label="Call Nikhil"><Phone size={20} /></a></div><p className="mt-7 inline-flex items-center gap-2 text-sm text-muted-foreground"><MapPin size={15} /> Jaipur, India · Open to opportunities</p></Reveal>
      <Reveal delay={.1}><div className="creative-card relative p-6 md:p-8">
        {isSuccess ? <div ref={successButtonRef} className="flex min-h-[430px] flex-col items-center justify-center text-center" role="status"><CheckCircle size={44} className="mb-5 text-primary" /><h3 className="text-2xl">Your message is on its way.</h3><p className="mt-3 text-sm text-muted-foreground">Thanks for reaching out. I’ll get back to you soon.</p></div> : <form ref={formRef} onSubmit={handleSubmit} className="space-y-5"><h3 className="mb-6 text-xl font-semibold">Leave me a note</h3><div><label htmlFor="contact-name" className="form-label">Your name</label><input id="contact-name" autoComplete="name" maxLength={120} value={name} onChange={(event) => setName(event.target.value)} placeholder="What should I call you?" className="creative-input" required /></div><div><label htmlFor="contact-email" className="form-label">Email address</label><input id="contact-email" type="email" autoComplete="email" maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@company.com" className="creative-input" required /></div><div><label htmlFor="contact-message" className="form-label">What’s on your mind?</label><textarea id="contact-message" maxLength={5000} rows={4} value={message} onChange={(event) => setMessage(event.target.value)} placeholder="A role, an idea, a collaboration…" className="creative-input resize-y" required /></div><button type="submit" disabled={isSubmitting} className="portfolio-button w-full bg-primary text-primary-foreground disabled:opacity-60"><Send size={16} />{isSubmitting ? 'Sending your note…' : WEB3FORMS_ACCESS_KEY ? 'Send message' : 'Open email composer'}</button><p className="text-xs leading-relaxed text-muted-foreground">{WEB3FORMS_ACCESS_KEY ? 'Delivered through Web3Forms. Your details are used to respond to your message.' : 'Your email app will open with this note ready to review and send.'}</p></form>}
      </div></Reveal>
    </div>
  </section>;
};
export default ContactSection;
