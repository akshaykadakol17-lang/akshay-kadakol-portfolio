'use client';
import { useEffect, useRef, useState } from 'react';

const SKILL_CATS = [
  {
    icon: '☁️', title: 'Salesforce Platform', color: '0,161,224',
    tag: '4 yrs production',
    skills: [
      { name: 'Apex / LWC / Aura', pct: 92, note: 'Core strength' },
      { name: 'Flows / Automation', pct: 90, note: 'Daily use' },
      { name: 'Sales, Service, Exp Cloud', pct: 88, note: 'All 3 clouds' },
      { name: 'Agentforce & Einstein AI', pct: 82, note: 'Live in prod' },
      { name: 'OmniStudio / MuleSoft', pct: 78, note: 'Enterprise' },
      { name: 'SOQL / Data Modeling', pct: 85, note: 'Optimized 1M+ rows' },
    ]
  },
  {
    icon: '🤖', title: 'AI & LLM Engineering', color: '162,89,255',
    tag: '2 yrs hands-on',
    skills: [
      { name: 'Claude Code / Cursor / MCP', pct: 90, note: 'Daily workflow' },
      { name: 'RAG Pipeline Design', pct: 85, note: 'Built in Salesforce' },
      { name: 'Prompt Engineering', pct: 84, note: 'Output evals' },
      { name: 'Multi-Agent Orchestration', pct: 78, note: 'Agentforce' },
      { name: 'Vector Search / Chroma', pct: 74, note: 'Personal projects' },
      { name: 'LLM APIs (Claude / GPT)', pct: 82, note: 'Production use' },
    ]
  },
  {
    icon: '📊', title: 'Data Analytics & Engineering', color: '0,245,196',
    tag: '4 yrs across roles',
    skills: [
      { name: 'SQL / SOQL Optimization', pct: 87, note: '60% perf gain' },
      { name: 'Data Pipeline Design', pct: 80, note: 'Cloud workflows' },
      { name: 'PostgreSQL / MySQL', pct: 78, note: 'Query tuning' },
      { name: 'GIS Data & Analytics', pct: 85, note: '500K+ records' },
      { name: 'Data Validation Frameworks', pct: 82, note: '45% error drop' },
      { name: 'DynamoDB / NoSQL', pct: 72, note: 'AWS projects' },
    ]
  },
  {
    icon: '⚡', title: 'Cloud & Infrastructure', color: '79,127,255',
    tag: '2.5 yrs TCS + AWS certs',
    skills: [
      { name: 'AWS (Lambda/EC2/S3)', pct: 85, note: 'AWS certified' },
      { name: 'CI/CD Jenkins / GH Actions', pct: 86, note: '12+ releases' },
      { name: 'Linux Admin / Bash', pct: 83, note: '0 P1 incidents' },
      { name: 'Terraform / IaC', pct: 78, note: '40→8 min deploys' },
      { name: 'Kubernetes / Docker', pct: 74, note: 'K8s on AWS' },
      { name: 'Azure & GCP', pct: 70, note: 'Multi-cloud ops' },
    ]
  },
  {
    icon: '💻', title: 'Software Engineering', color: '255,211,107',
    tag: '4+ yrs',
    skills: [
      { name: 'Python', pct: 85, note: 'Automation + AI' },
      { name: 'REST API Design', pct: 88, note: 'OAuth 2.0 / MuleSoft' },
      { name: 'Apex / Java', pct: 86, note: 'Enterprise apps' },
      { name: 'JavaScript / TypeScript', pct: 74, note: 'LWC + Next.js' },
      { name: 'Agile / Scrum / JIRA', pct: 90, note: 'All projects' },
      { name: 'Technical Documentation', pct: 82, note: 'API + system design' },
    ]
  },
  {
    icon: '🔧', title: 'DevOps & Salesforce DX', color: '255,107,107',
    tag: 'Daily tools',
    skills: [
      { name: 'Copado / Gearset / SFDX', pct: 88, note: '12+ prod releases' },
      { name: 'Git / GitHub / Bitbucket', pct: 90, note: 'All projects' },
      { name: 'Jenkins Pipelines', pct: 82, note: 'CI/CD automation' },
      { name: 'GitHub Actions', pct: 80, note: 'Workflow automation' },
      { name: 'Ant Migration Tool', pct: 75, note: 'Legacy deploys' },
      { name: 'Docker / Containers', pct: 72, note: 'Microservices' },
    ]
  },
];

const TECH_MARQUEE = [
  'Apex','LWC','Agentforce','Einstein','Python','TypeScript','AWS Lambda','Kubernetes',
  'Terraform','Claude API','RAG','Vector Search','PostgreSQL','MuleSoft','OAuth 2.0',
  'Docker','Jenkins','GitHub Actions','SOQL','Data Pipelines','GIS Analytics','REST APIs',
  'Apex','LWC','Agentforce','Einstein','Python','TypeScript','AWS Lambda','Kubernetes',
  'Terraform','Claude API','RAG','Vector Search','PostgreSQL','MuleSoft','OAuth 2.0',
  'Docker','Jenkins','GitHub Actions','SOQL','Data Pipelines','GIS Analytics','REST APIs',
];

export default function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState<number|null>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} style={{ padding: '7rem 1.5rem', position: 'relative', zIndex: 1 }}>
      <div style={{ position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(79,127,255,0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div className={`fade-up ${visible ? 'visible' : ''}`} style={{ marginBottom: '3.5rem' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--accent)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.6rem' }}>Full Stack of Skills</div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 'clamp(1.8rem,4vw,2.8rem)', letterSpacing: '-0.03em' }}>
            Software · Data · Cloud · <span className="grad-text">AI</span>
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginTop: '0.75rem', maxWidth: 560, lineHeight: 1.7 }}>
            I don't fit one box. I build across the full stack — enterprise Salesforce, cloud infrastructure, data pipelines, and AI systems.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1.25rem', marginBottom: '4rem' }}>
          {SKILL_CATS.map((cat, ci) => (
            <div key={cat.title}
              onMouseEnter={() => setHovered(ci)} onMouseLeave={() => setHovered(null)}
              className={`fade-up glass ${visible ? 'visible' : ''}`}
              style={{ borderRadius: '20px', padding: '1.6rem', transitionDelay: `${ci * 0.08}s`, transform: hovered === ci ? 'translateY(-8px) scale(1.01)' : 'translateY(0)', transition: 'transform 0.3s cubic-bezier(0.16,1,0.3,1), box-shadow 0.3s', boxShadow: hovered === ci ? `0 24px 60px rgba(0,0,0,0.4), 0 0 30px rgba(${cat.color},0.12)` : '0 4px 20px rgba(0,0,0,0.15)', borderColor: hovered === ci ? `rgba(${cat.color},0.3)` : 'rgba(79,127,255,0.1)' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                <div style={{ width: 42, height: 42, borderRadius: '12px', background: `rgba(${cat.color},0.12)`, border: `0.5px solid rgba(${cat.color},0.25)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>{cat.icon}</div>
                <div>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '0.92rem', color: `rgb(${cat.color})` }}>{cat.title}</div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--muted)', marginTop: '0.1rem', letterSpacing: '0.04em' }}>{cat.tag}</div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
                {cat.skills.map((s, si) => (
                  <div key={s.name}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '0.28rem' }}>
                      <div>
                        <span style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{s.name}</span>
                        <span style={{ fontSize: '0.62rem', color: `rgba(${cat.color},0.6)`, marginLeft: '0.5rem' }}>{s.note}</span>
                      </div>
                      <span style={{ fontSize: '0.72rem', color: `rgb(${cat.color})`, fontWeight: 600, flexShrink: 0, marginLeft: '0.5rem' }}>{s.pct}%</span>
                    </div>
                    <div style={{ height: 3, background: 'rgba(255,255,255,0.06)', borderRadius: '100px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: visible ? `${s.pct}%` : '0%', background: `linear-gradient(90deg, rgba(${cat.color},0.7), rgba(${cat.color},1))`, borderRadius: '100px', transition: `width 1.2s cubic-bezier(0.16,1,0.3,1) ${(si*0.07 + ci*0.08 + 0.3)}s` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Marquee */}
        <div style={{ overflow: 'hidden', padding: '0.5rem 0', maskImage: 'linear-gradient(90deg, transparent, black 10%, black 90%, transparent)' }}>
          <div className="animate-marquee" style={{ display: 'flex', gap: '0', whiteSpace: 'nowrap', width: 'max-content' }}>
            {TECH_MARQUEE.map((t, i) => (
              <span key={i} style={{ padding: '0.3rem 0.9rem', margin: '0 0.3rem', fontSize: '0.76rem', letterSpacing: '0.05em', background: 'rgba(79,127,255,0.05)', border: '0.5px solid rgba(79,127,255,0.12)', borderRadius: '100px', color: 'var(--muted)', flexShrink: 0 }}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
