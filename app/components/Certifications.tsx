'use client';
import { useEffect, useRef, useState } from 'react';

const CERTS = [
  { icon: '☁️', name: 'Salesforce Certified Administrator', code: 'ADM-201', color: '0,161,224' },
  { icon: '🔧', name: 'Advanced Administrator', code: 'ADM-211', color: '0,161,224' },
  { icon: '🤖', name: 'Salesforce AI Associate', code: 'AI Assoc', color: '162,89,255' },
  { icon: '🧠', name: 'Agentforce Specialist', code: 'Agentforce', color: '162,89,255' },
  { icon: '⚡', name: 'AWS Cloud Practitioner', code: 'CLF-C02', color: '255,153,0' },
  { icon: '🔮', name: 'AWS AI Practitioner', code: 'AIF-C01', color: '255,153,0' },
];

export default function Certifications() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} style={{ padding: '5rem 1.5rem', position: 'relative', zIndex: 1, background: 'rgba(7,7,26,0.5)', borderTop: '0.5px solid rgba(79,127,255,0.08)', borderBottom: '0.5px solid rgba(79,127,255,0.08)' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <div className={`fade-up ${visible ? 'visible' : ''}`} style={{ marginBottom: '2.5rem', textAlign: 'center' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--accent)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.6rem' }}>Credentials</div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 'clamp(1.6rem,3.5vw,2.4rem)', letterSpacing: '-0.03em' }}>
            <span className="grad-text">6 Certifications</span>
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>M.S. Information Technology & Management · UT Dallas · GPA 3.8 · Graduated May 2026</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px,1fr))', gap: '1rem' }}>
          {CERTS.map((c, i) => (
            <div key={c.name} className={`fade-up glass ${visible ? 'visible' : ''}`} style={{
              borderRadius: '14px', padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem',
              transitionDelay: `${i * 0.08}s`,
              borderColor: `rgba(${c.color},0.18)`,
              transition: 'transform 0.2s, border-color 0.2s, box-shadow 0.2s',
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = `0 16px 40px rgba(${c.color},0.12)`; }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLDivElement).style.boxShadow = 'none'; }}
            >
              <div style={{ width: 44, height: 44, borderRadius: '12px', background: `rgba(${c.color},0.1)`, border: `0.5px solid rgba(${c.color},0.25)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>
                {c.icon}
              </div>
              <div>
                <div style={{ fontSize: '0.84rem', fontWeight: 500, lineHeight: 1.4 }}>{c.name}</div>
                <div style={{ fontSize: '0.72rem', color: `rgb(${c.color})`, marginTop: '0.2rem', letterSpacing: '0.04em' }}>{c.code}</div>
              </div>
              <div style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--accent3)' }}>✓</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
