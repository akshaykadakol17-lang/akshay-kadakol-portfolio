'use client';
import { useEffect, useRef, useState } from 'react';

const PROJECTS = [
  {
    emoji: '⚡', bg: 'radial-gradient(135deg at 30% 40%, #001840 0%, #020a14 100%)',
    accent: '0,161,224',
    tag: 'Salesforce · Experience Cloud',
    title: 'Salesforce Care Portal',
    desc: 'End-to-end mobile care portal on Experience Cloud. Full data model, REST API integration to AWS, LWC component hierarchy, and security model (Profiles, Permission Sets, OWD).',
    tech: ['LWC','Apex','Experience Cloud','REST APIs','AWS','Data Model'],
    highlight: '30% efficiency gain',
  },
  {
    emoji: '🧠', bg: 'radial-gradient(135deg at 70% 30%, #110030 0%, #06020f 100%)',
    accent: '162,89,255',
    tag: 'AI · Python · Agentic',
    title: 'Self-Improving Call Center Agent',
    desc: 'AI sales agent that analyzes its own call transcripts, identifies weak objection handling, and rewrites its script before the next call. Every conversation is training data.',
    tech: ['Python','LLM APIs','Agentic Loop','Transcript Analysis'],
    highlight: 'Fully autonomous loop',
  },
  {
    emoji: '🔍', bg: 'radial-gradient(135deg at 20% 80%, #001520 0%, #020810 100%)',
    accent: '0,245,196',
    tag: 'AI · RAG · Vector Search',
    title: 'Deep Research Agent',
    desc: 'Research agent decomposing complex questions into sub-questions, retrieving from dual memory (episodic buffer + Chroma vector store) with token & cost budget enforcement.',
    tech: ['Python','Chroma','RAG','Vector Search','tiktoken'],
    highlight: 'Dual memory architecture',
  },
  {
    emoji: '🚗', bg: 'radial-gradient(135deg at 60% 20%, #001008 0%, #020806 100%)',
    accent: '79,127,255',
    tag: 'AWS · Serverless',
    title: 'Wild Rydes Serverless App',
    desc: 'Serverless unicorn ride-sharing app on AWS with Lambda, API Gateway, Cognito (OAuth 2.0), and DynamoDB. Secure REST APIs, auth flows, optimized data layer.',
    tech: ['AWS Lambda','API Gateway','Cognito','DynamoDB','OAuth 2.0'],
    highlight: 'Zero server management',
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="projects" ref={sectionRef} style={{ padding: '7rem 1.5rem', position: 'relative', zIndex: 1 }}>
      <div style={{ position: 'absolute', bottom: '20%', right: 0, width: 500, height: 500, background: 'radial-gradient(circle, rgba(162,89,255,0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1080, margin: '0 auto' }}>
        <div className={`fade-up ${visible ? 'visible' : ''}`} style={{ marginBottom: '3.5rem' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--accent)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.6rem' }}>Selected Work</div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 'clamp(1.8rem,4vw,2.8rem)', letterSpacing: '-0.03em' }}>
            Projects that <span className="grad-text">shipped</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(460px,1fr))', gap: '1.5rem' }}>
          {PROJECTS.map((p, i) => (
            <TiltCard key={p.title} project={p} visible={visible} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TiltCard({ project: p, visible, delay }: { project: typeof PROJECTS[0], visible: boolean, delay: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current!;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    card.style.transform = `perspective(1000px) rotateY(${x/30}deg) rotateX(${-y/30}deg) translateY(-6px)`;
  };
  const onMouseLeave = () => { cardRef.current!.style.transform = 'perspective(1000px) rotateY(0) rotateX(0) translateY(0)'; };

  return (
    <div
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={`fade-up glass`}
      style={{
        borderRadius: '20px', overflow: 'hidden',
        transitionDelay: `${delay}s`,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(40px)',
        transition: `opacity 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}s, box-shadow 0.2s`,
        boxShadow: '0 8px 30px rgba(0,0,0,0.3)',
        cursor: 'default',
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Thumb */}
      <div style={{ background: p.bg, aspectRatio: '16/8', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: p.bg, filter: 'blur(30px)', transform: 'scale(1.5)', opacity: 0.7 }} />
        <span style={{ fontSize: '3.5rem', position: 'relative', zIndex: 1 }}>{p.emoji}</span>
        {/* Highlight badge */}
        <div style={{ position: 'absolute', top: '1rem', right: '1rem', fontSize: '0.65rem', padding: '0.2rem 0.65rem', borderRadius: '100px', background: `rgba(${p.accent},0.15)`, border: `0.5px solid rgba(${p.accent},0.35)`, color: `rgb(${p.accent})`, letterSpacing: '0.06em' }}>
          {p.highlight}
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '1.5rem' }}>
        <div style={{ fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: `rgb(${p.accent})`, background: `rgba(${p.accent},0.1)`, borderRadius: '100px', padding: '0.18rem 0.65rem', display: 'inline-block', marginBottom: '0.65rem' }}>
          {p.tag}
        </div>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.5rem' }}>{p.title}</div>
        <div style={{ fontSize: '0.83rem', color: 'var(--muted)', lineHeight: 1.65, marginBottom: '1.1rem' }}>{p.desc}</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
          {p.tech.map(t => (
            <span key={t} style={{ fontSize: '0.67rem', padding: '0.18rem 0.55rem', borderRadius: '4px', background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(255,255,255,0.08)', color: 'var(--muted)' }}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
