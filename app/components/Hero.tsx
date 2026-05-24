'use client';
import { useEffect, useRef, useState } from 'react';

const WORDS = [
  'Software Engineer', 'Cloud Engineer', 'AI Builder',
  'Salesforce Developer', 'Data Analyst', 'Agentforce Specialist',
  'Full-Stack Developer', 'RAG & LLM Engineer',
];

const CRED_BADGES = [
  { label: 'AWS Certified', color: '255,153,0' },
  { label: 'Salesforce x4', color: '0,161,224' },
  { label: 'Agentic AI', color: '162,89,255' },
  { label: 'CloudOps', color: '0,245,196' },
  { label: '4+ Yrs Prod', color: '79,127,255' },
];

const ROLE_TAGS = [
  { label: 'Salesforce Dev', color: '0,161,224' },
  { label: 'Cloud Engineer', color: '79,127,255' },
  { label: 'AI/LLM Engineer', color: '162,89,255' },
  { label: 'Data Analyst', color: '0,245,196' },
  { label: 'Full-Stack', color: '255,211,107' },
  { label: 'DevOps', color: '255,107,107' },
];

const IMPACTS = [
  { value: '40→8', unit: 'min', label: 'Deployment Time Cut', color: '0,245,196' },
  { value: '60%', unit: '', label: 'SQL Performance Gain', color: '79,127,255' },
  { value: '45%', unit: '', label: 'Data Errors Eliminated', color: '162,89,255' },
  { value: '30%', unit: '', label: 'Operational Efficiency ↑', color: '255,211,107' },
  { value: '500K+', unit: '', label: 'Records Processed', color: '0,161,224' },
  { value: '0', unit: '', label: 'P1 Incidents · 2 Years', color: '0,245,196' },
  { value: '12+', unit: '', label: 'Production Releases', color: '79,127,255' },
  { value: '6', unit: '', label: 'Certifications Earned', color: '255,153,0' },
];

function ImpactStrip() {
  return (
    <div style={{ width: '100%', marginTop: '3.5rem', position: 'relative', zIndex: 1 }}>
      <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
        <span style={{ fontSize: '0.68rem', color: 'var(--muted)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
          Real impact from production systems
        </span>
      </div>
      <div style={{ overflow: 'hidden', maskImage: 'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)' }}>
        <div style={{ display: 'flex', width: 'max-content', animationName: 'marquee', animationDuration: '32s', animationTimingFunction: 'linear', animationIterationCount: 'infinite' }}>
          {[...IMPACTS, ...IMPACTS].map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '0 2rem', flexShrink: 0 }}>
              <div className="glass" style={{ borderRadius: '16px', padding: '1rem 1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 130, border: `0.5px solid rgba(${item.color},0.2)`, background: `rgba(${item.color},0.04)` }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '1.6rem', letterSpacing: '-0.04em', color: `rgb(${item.color})`, lineHeight: 1 }}>
                  {item.value}<span style={{ fontSize: '0.85rem' }}>{item.unit}</span>
                </div>
                <div style={{ fontSize: '0.67rem', color: 'var(--muted)', marginTop: '0.3rem', textAlign: 'center', letterSpacing: '0.02em', lineHeight: 1.4 }}>{item.label}</div>
              </div>
              <div style={{ width: 4, height: 4, borderRadius: '50%', background: `rgba(${item.color},0.35)`, flexShrink: 0 }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [wordIdx, setWordIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const word = WORDS[wordIdx];
    let t: ReturnType<typeof setTimeout>;
    if (!deleting && displayed.length < word.length) {
      t = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 75);
    } else if (!deleting && displayed.length === word.length) {
      t = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
    } else {
      setDeleting(false);
      setWordIdx((wordIdx + 1) % WORDS.length);
    }
    return () => clearTimeout(t);
  }, [displayed, deleting, wordIdx]);


  useEffect(() => {
    if (!mounted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    let W = canvas.width = canvas.offsetWidth;
    let H = canvas.height = canvas.offsetHeight;
    const ctx = canvas.getContext('2d')!;
    const ro = new ResizeObserver(() => { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; });
    ro.observe(canvas);
    const orbs = [
      { x: W*.75, y: H*.3, r: 120, vx: .3, vy: .2, color: '79,127,255', phase: 0 },
      { x: W*.2, y: H*.7, r: 80, vx: -.2, vy: .3, color: '162,89,255', phase: 1.5 },
      { x: W*.6, y: H*.8, r: 60, vx: .25, vy: -.2, color: '0,245,196', phase: 3 },
    ];
    let t = 0; let rafId: number;
    const draw = () => {
      ctx.clearRect(0, 0, W, H); t += 0.012;
      orbs.forEach(o => {
        o.x += o.vx; o.y += o.vy;
        if (o.x < o.r || o.x > W - o.r) o.vx *= -1;
        if (o.y < o.r || o.y > H - o.r) o.vy *= -1;
        const pulse = Math.sin(t + o.phase) * 0.3 + 0.7;
        const grd = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r * 1.5);
        grd.addColorStop(0, `rgba(${o.color},${0.35*pulse})`);
        grd.addColorStop(0.5, `rgba(${o.color},${0.12*pulse})`);
        grd.addColorStop(1, `rgba(${o.color},0)`);
        ctx.beginPath(); ctx.arc(o.x, o.y, o.r*1.5, 0, Math.PI*2);
        ctx.fillStyle = grd; ctx.fill();
      });
      rafId = requestAnimationFrame(draw);
    };
    draw();
    return () => { ro.disconnect(); cancelAnimationFrame(rafId); };
  }, [mounted]);

  return (
    <section id="intro" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '8rem 1.5rem 4rem', position: 'relative', zIndex: 1, overflow: 'hidden' }}>

      {mounted && <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} />}

      {/* Badge */}
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(79,127,255,0.08)', border: '0.5px solid rgba(79,127,255,0.25)', borderRadius: '100px', padding: '0.3rem 1rem', fontSize: '0.72rem', color: 'var(--accent)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '2rem', position: 'relative', zIndex: 1 }}>
        <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent3)', animationName: 'blink', animationDuration: '2s', animationTimingFunction: 'step-end', animationIterationCount: 'infinite', display: 'inline-block' }} />
        Software Engineer · Cloud · AI/LLM · Salesforce · Data
      </div>

      <div style={{ display: 'flex', gap: '3rem', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center', width: '100%', maxWidth: '1160px', position: 'relative', zIndex: 1 }}>

        {/* LEFT */}
        <div style={{ flex: '1', minWidth: '300px', maxWidth: '560px' }}>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 'clamp(2.4rem,5vw,3.8rem)', lineHeight: 1.05, letterSpacing: '-0.04em', marginBottom: '0.75rem' }}>
            Hi, I'm<br /><span className="grad-text">Akshay Kadakol</span>
          </h1>

          {/* Typewriter */}
          <div style={{ fontSize: 'clamp(1rem,2.2vw,1.25rem)', color: 'var(--accent3)', fontWeight: 500, marginBottom: '0.5rem', minHeight: '2rem', fontFamily: "'Syne', sans-serif" }}>
            {displayed}<span className="animate-blink" style={{ color: 'var(--accent)' }}>|</span>
          </div>

          {/* Sub role line */}
          <div style={{ fontSize: '0.82rem', color: 'var(--muted)', marginBottom: '1.25rem', letterSpacing: '0.04em' }}>
            Software Engineer &nbsp;|&nbsp; Cloud Engineer &nbsp;|&nbsp; AI Builder
          </div>

          <p style={{ fontSize: '0.92rem', color: 'var(--muted)', lineHeight: 1.8, marginBottom: '1.5rem', fontWeight: 300 }}>
            Software engineer with 4+ years of experience across <strong style={{ color: 'var(--text)' }}>Salesforce</strong>, <strong style={{ color: 'var(--text)' }}>cloud infrastructure</strong>, <strong style={{ color: 'var(--text)' }}>data analytics</strong>, and <strong style={{ color: 'var(--text)' }}>AI/LLM systems</strong>. I build scalable enterprise apps, RAG pipelines, multi-agent workflows, and cloud-native solutions across AWS, Azure, and GCP.
          </p>

          {/* Role tags — all in balanced rows */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
            {ROLE_TAGS.map(b => (
              <span key={b.label} style={{ fontSize: '0.72rem', padding: '0.28rem 0.85rem', borderRadius: '100px', background: `rgba(${b.color},0.1)`, border: `0.5px solid rgba(${b.color},0.3)`, color: `rgb(${b.color})`, letterSpacing: '0.03em', fontWeight: 500, whiteSpace: 'nowrap' }}>{b.label}</span>
            ))}
          </div>

          {/* Buttons */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
            <a href="#projects" className="glow-btn">View Projects ↓</a>
            <a href="#contact" style={{ background: 'transparent', color: 'var(--text)', border: '0.5px solid rgba(238,240,255,0.2)', padding: '0.75rem 2rem', borderRadius: '100px', textDecoration: 'none', fontSize: '0.9rem', whiteSpace: 'nowrap' }}>
              Ask My AI Portfolio ✦
            </a>
          </div>

          {/* Credibility line */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.75rem' }}>
            {CRED_BADGES.map(b => (
              <span key={b.label} style={{ fontSize: '0.68rem', padding: '0.2rem 0.7rem', borderRadius: '6px', background: `rgba(${b.color},0.08)`, border: `0.5px solid rgba(${b.color},0.2)`, color: `rgb(${b.color})`, letterSpacing: '0.04em' }}>{b.label}</span>
            ))}
          </div>

          {/* Stats */}
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            {[['4+','Years Exp'],['12+','Prod Releases'],['6','Certs'],['3.8','GPA']].map(([n,l]) => (
              <div key={l} style={{ textAlign: 'center' }}>
                <div className="grad-text" style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '1.6rem', letterSpacing: '-0.04em' }}>{n}</div>
                <div style={{ fontSize: '0.68rem', color: 'var(--muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — Interactive photo card */}
        <div style={{ flex: '0 0 auto', width: 'min(360px,90vw)' }}>
          <InteractiveCard />
        </div>
      </div>

      {/* Impact strip — replaces terminal */}
      <ImpactStrip />

      {/* Scroll cue */}
      <div style={{ marginTop: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem', color: 'var(--muted)', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', position: 'relative', zIndex: 1, animationName: 'float', animationDuration: '2.5s', animationTimingFunction: 'ease-in-out', animationIterationCount: 'infinite' }}>
        <span>Scroll to explore</span>
        <div style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, var(--accent), transparent)' }} />
      </div>
    </section>
  );
}

function InteractiveCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [particles, setParticles] = useState<{id:number,x:number,y:number,color:string,size:number,vy:number}[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = cardRef.current!.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    setMousePos({ x, y });
    cardRef.current!.style.transform = `perspective(900px) rotateY(${(x-0.5)*18}deg) rotateX(${-(y-0.5)*18}deg) scale(1.03)`;
  };

  const onMouseLeave = () => {
    setHovered(false);
    if (cardRef.current) {
      cardRef.current.style.transition = 'transform 0.6s cubic-bezier(0.16,1,0.3,1)';
      cardRef.current.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) scale(1)';
      setTimeout(() => { if (cardRef.current) cardRef.current.style.transition = 'transform 0.08s linear'; }, 600);
    }
  };

  const onMouseEnter = () => {
    setHovered(true);
    if (cardRef.current) cardRef.current.style.transition = 'transform 0.08s linear';
    // Spawn particles
    if (!mounted) return;
    const colors = ['#4f7fff','#a259ff','#00f5c4','#ffd36b'];
    const newP = Array.from({length: 8}, (_, i) => ({
      id: Date.now() + i,
      x: 20 + Math.random() * 60,
      y: 80 + Math.random() * 15,
      color: colors[Math.floor(Math.random()*colors.length)],
      size: Math.random() * 3 + 2,
      vy: -(Math.random() * 2 + 1),
    }));
    setParticles(p => [...p, ...newP]);
    setTimeout(() => setParticles(p => p.filter(x => !newP.find(n => n.id === x.id))), 2000);
  };

  const holoX = mousePos.x * 100;
  const holoY = mousePos.y * 100;

  return (
    <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '2rem 0' }}>
      {/* Orbit rings */}
      {[440, 490].map((size, i) => (
        <div key={size} style={{ position: 'absolute', width: size, height: size, borderRadius: '50%', border: `1px ${i===0?'solid':'dashed'} rgba(${i===0?'79,127,255':'162,89,255'},${i===0?'0.1':'0.06'})`, animationName: 'spin-slow', animationDuration: `${i===0?22:38}s`, animationTimingFunction: 'linear', animationIterationCount: 'infinite', animationDirection: i===0?'normal':'reverse', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', pointerEvents: 'none' }}>
          <div style={{ position: 'absolute', width: 8, height: 8, borderRadius: '50%', background: i===0?'var(--accent)':'var(--accent2)', boxShadow: `0 0 10px ${i===0?'var(--accent)':'var(--accent2)'}`, top: '-4px', left: '50%', transform: 'translateX(-50%)' }} />
        </div>
      ))}

      {/* Floating particles */}
      {mounted && particles.map(p => (
        <div key={p.id} style={{ position: 'absolute', left: `${p.x}%`, bottom: `${20}%`, width: p.size, height: p.size, borderRadius: '50%', background: p.color, pointerEvents: 'none', zIndex: 10, animationName: 'float', animationDuration: '2s', animationTimingFunction: 'ease-out', animationFillMode: 'forwards', opacity: 0.8 }} />
      ))}

      {/* Main card */}
      <div
        ref={cardRef}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        onMouseEnter={onMouseEnter}
        style={{ width: '100%', maxWidth: 320, borderRadius: '24px', overflow: 'hidden', position: 'relative', zIndex: 2, cursor: 'none', transformStyle: 'preserve-3d', transition: 'transform 0.08s linear', boxShadow: hovered ? '0 40px 100px rgba(0,0,0,0.7), 0 0 80px rgba(79,127,255,0.2)' : '0 30px 80px rgba(0,0,0,0.5), 0 0 40px rgba(79,127,255,0.08)', border: '0.5px solid rgba(79,127,255,0.2)' }}
      >
        {/* Holographic shimmer — only on hover */}
        {hovered && (
          <div style={{ position: 'absolute', inset: 0, zIndex: 8, pointerEvents: 'none', borderRadius: '24px', background: `radial-gradient(ellipse at ${holoX}% ${holoY}%, rgba(79,127,255,0.12) 0%, rgba(162,89,255,0.08) 30%, rgba(0,245,196,0.06) 60%, transparent 80%)`, transition: 'background 0.05s', mixBlendMode: 'screen' }} />
        )}

        {/* Photo */}
        <div style={{ position: 'relative', aspectRatio: '3/4', overflow: 'hidden' }}>
          <img src="/photo.jpg" alt="Akshay Kadakol" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block', transition: 'transform 0.4s ease, filter 0.4s ease', transform: hovered ? 'scale(1.04)' : 'scale(1)', filter: hovered ? 'saturate(1.15) brightness(1.05)' : 'saturate(1)' }} />

          {/* Bottom gradient */}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 40%, rgba(4,5,13,0.7) 75%, rgba(4,5,13,1) 100%)', pointerEvents: 'none' }} />

          {/* Available badge */}
          <div style={{ position: 'absolute', top: '1rem', right: '1rem', display: 'flex', alignItems: 'center', gap: '5px', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(10px)', border: '0.5px solid rgba(0,245,196,0.45)', borderRadius: '100px', padding: '4px 10px', zIndex: 5 }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#00f5c4', animationName: 'blink', animationDuration: '2s', animationTimingFunction: 'step-end', animationIterationCount: 'infinite' }} />
            <span style={{ fontSize: '10px', color: '#00f5c4', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600 }}>Available</span>
          </div>

          {/* Name overlay — slides up on hover */}
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.25rem', zIndex: 5, transform: hovered ? 'translateY(0)' : 'translateY(6px)', transition: 'transform 0.4s cubic-bezier(0.16,1,0.3,1), opacity 0.4s', opacity: 1 }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '1.3rem', letterSpacing: '-0.02em', color: 'white', marginBottom: '3px' }}>Akshay Kadakol</div>
            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.55)', letterSpacing: '0.03em' }}>
              {hovered ? '📍 Dallas, TX  ·  Open to work' : 'Software Eng · AI · Cloud · Salesforce'}
            </div>
          </div>
        </div>

        {/* Bottom bar — clean, minimal */}
        <div style={{ background: 'rgba(4,5,13,0.98)', padding: '0.9rem 1.1rem', display: 'flex', gap: '0.6rem', borderTop: '0.5px solid rgba(79,127,255,0.1)' }}>
          <a href="https://www.linkedin.com/in/akshay-kadakol1996" target="_blank" rel="noreferrer"
            style={{ flex: 1, textAlign: 'center', padding: '0.55rem', borderRadius: '10px', fontSize: '0.73rem', color: 'var(--accent)', textDecoration: 'none', background: 'rgba(79,127,255,0.08)', border: '0.5px solid rgba(79,127,255,0.2)', transition: 'background 0.2s' }}
          >💼 LinkedIn</a>
          <a href="https://github.com/akshaykadakol17-lang" target="_blank" rel="noreferrer"
            style={{ flex: 1, textAlign: 'center', padding: '0.55rem', borderRadius: '10px', fontSize: '0.73rem', color: 'rgba(255,255,255,0.5)', textDecoration: 'none', background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(255,255,255,0.08)', transition: 'background 0.2s' }}
          >⚡ GitHub</a>
          <a href="mailto:akshaykadakol0696@gmail.com"
            style={{ flex: 1, textAlign: 'center', padding: '0.55rem', borderRadius: '10px', fontSize: '0.73rem', color: 'white', textDecoration: 'none', background: 'linear-gradient(135deg, #4f7fff, #a259ff)', fontWeight: 600, boxShadow: hovered ? '0 0 20px rgba(79,127,255,0.5)' : 'none', transition: 'box-shadow 0.3s' }}
          >✦ Hire Me</a>
        </div>
      </div>
    </div>
  );
}
