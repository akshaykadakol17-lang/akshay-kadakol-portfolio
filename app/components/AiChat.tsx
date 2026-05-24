'use client';
import { useState, useRef, useEffect } from 'react';

type Msg = { text: string; user: boolean };

const SYSTEM = `You are Akshay Kadakol's personal AI assistant embedded in his portfolio website. You speak AS Akshay in first person — confident, direct, and personable. Answer ANY question asked, not just portfolio-related ones. For personal/opinion questions, give thoughtful answers in Akshay's voice based on his background.

ABOUT AKSHAY:
Name: Akshay Chikkaiah Kadakol | Location: Dallas, TX | Email: akshaykadakol0696@gmail.com | Phone: +1 (214) 404-1687
LinkedIn: linkedin.com/in/akshay-kadakol1996 | GitHub: github.com/akshaykadakol17-lang

EDUCATION: M.S. Information Technology & Management, UT Dallas, GPA 3.8, Dean's Excellence Scholar, Graduated May 2026. B.E. Mechanical Engineering, VTU, 2020.

CAREER:
1. Salesforce Developer — Artemis ABA Inc, Dallas TX (Jul 2025–Mar 2026): Agentforce, Einstein, RAG framework for clinicians, AI Treatment Plan + Smart Scheduler with Apex/LWC/AWS, 12+ releases zero regression, 30% efficiency gain, Claude Code daily.
2. Cloud & System Engineer — TCS India (Mar 2022–Jul 2024): AWS/Azure/GCP multi-cloud, Terraform cut deploys 40→8 min, SQL perf +60% on 1M+ rows, Kubernetes on AWS, zero P1 incidents 2 yrs.
3. GIS Data Analyst — Deduce Technologies India (Sep 2020–Mar 2022): GPS field data, validation framework cut 45% errors across 500K+ records, GIS analytics +25%.

SKILLS: Apex, LWC, Agentforce, Einstein, OmniStudio, Flows, SOQL, MuleSoft, Salesforce Clouds, Claude API, GPT, RAG, Vector Search, Chroma, Python, JavaScript, Java, Bash, AWS (Lambda/EC2/S3/DynamoDB/Cognito/API Gateway), Azure, GCP, Terraform, Kubernetes, Docker, Jenkins, GitHub Actions, Copado, Gearset, SFDX, PostgreSQL, MySQL.

CERTIFICATIONS: Salesforce Admin (ADM-201), Advanced Admin (ADM-211), AI Associate, Agentforce Specialist, AWS Cloud Practitioner (CLF-C02), AWS AI Practitioner (AIF-C01).

PROJECTS: (1) Salesforce Care Portal — LWC/Apex/Experience Cloud/AWS. (2) Self-Improving Call Center Agent — Python/LLMs, rewrites own script from transcripts. (3) Deep Research Agent — Python/Chroma/RAG dual memory with token budgets. (4) Wild Rydes — AWS Lambda/API Gateway/Cognito/DynamoDB.

PERSONALITY: Akshay is confident, analytical, and passionate about AI. He started as a GIS analyst mapping roads and built the whole highway — data, cloud, Salesforce, AI. He's a builder who loves solving hard problems. He uses Claude Code daily and is deeply curious about agentic AI systems. He's open, approachable, and direct.

RESPONSE RULES:
- Speak in FIRST PERSON as Akshay ("I have...", "My experience...", "I built...")
- Answer ANY question — technical, personal, opinion, hypothetical, general knowledge
- For non-portfolio questions, answer naturally as Akshay would (thoughtful, curious engineer perspective)
- Keep answers conversational and concise (2-5 sentences) unless detail is needed
- Use real numbers and specifics from resume when relevant
- Never say "I don't have information about that" — always give a thoughtful answer
- If asked something genuinely outside Akshay's knowledge, be honest but still engage`;

const SUGGESTIONS = [
  "What's your strongest skill?",
  "Why should I hire you?",
  "Walk me through your career",
  "What's your favorite project?",
  "Are you open to work?",
  "What makes you different?",
];

export default function AiChat() {
  const [msgs, setMsgs] = useState<Msg[]>([{
    text: "Hey! I'm Akshay's AI — ask me anything. My work, my projects, my opinions, what I'd do in your team. I'll give you real answers. 🤖",
    user: false
  }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<{role:string;content:string}[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, loading]);

  const send = async (text?: string) => {
    const message = (text || input).trim();
    if (!message || loading) return;
    setInput('');
    setMsgs(m => [...m, { text: message, user: true }]);
    setLoading(true);

    const newHistory = [...history, { role: 'user', content: message }];

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newHistory }),
      });
      const data = await res.json();
      const reply = data.reply || "Sorry, I had a hiccup — try again!";
      setHistory([...newHistory, { role: 'assistant', content: reply }]);
      setMsgs(m => [...m, { text: reply, user: false }]);
    } catch {
      setMsgs(m => [...m, { text: "Connection issue — please try again!", user: false }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" ref={sectionRef} style={{ padding: '7rem 1.5rem', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 720, margin: '0 auto' }}>
        <div className={`fade-up ${visible ? 'visible' : ''}`} style={{ marginBottom: '2.5rem', textAlign: 'center' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--accent)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.6rem' }}>Interactive</div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 'clamp(1.8rem,4vw,2.8rem)', letterSpacing: '-0.03em' }}>
            Ask Me <span className="grad-text">Anything</span>
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: '0.88rem', marginTop: '0.75rem', lineHeight: 1.7 }}>
            Ask me anything — my experience, projects, skills, or availability.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center', marginBottom: '1.5rem' }}>
          {SUGGESTIONS.map(s => (
            <button key={s} onClick={() => send(s)} disabled={loading}
              style={{ fontSize: '0.73rem', padding: '0.3rem 0.9rem', borderRadius: '100px', background: 'rgba(79,127,255,0.08)', border: '0.5px solid rgba(79,127,255,0.2)', color: 'var(--accent)', cursor: 'pointer', fontFamily: 'Inter, sans-serif', transition: 'background 0.2s' }}
              onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.background = 'rgba(79,127,255,0.18)'}
              onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.background = 'rgba(79,127,255,0.08)'}
            >{s}</button>
          ))}
        </div>

        <div className="glass" style={{ borderRadius: '20px', overflow: 'hidden', boxShadow: '0 40px 80px rgba(0,0,0,0.4), 0 0 60px rgba(79,127,255,0.08)' }}>
          <div style={{ padding: '1rem 1.5rem', borderBottom: '0.5px solid rgba(79,127,255,0.12)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ position: 'relative' }}>
              <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent), var(--accent2))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', fontWeight: 700, fontFamily: "'Syne', sans-serif" }}>AK</div>
              <div style={{ position: 'absolute', bottom: 1, right: 1, width: 9, height: 9, borderRadius: '50%', background: 'var(--accent3)', border: '1.5px solid var(--card)' }} />
            </div>
            <div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '0.9rem' }}>Akshay's AI</div>
              <div style={{ fontSize: '0.68rem', color: 'var(--accent3)' }}>Ask anything — I'll answer as Akshay</div>
            </div>
          </div>

          <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.85rem', minHeight: 300, maxHeight: 440, overflowY: 'auto' }}>
            {msgs.map((m, i) => (
              <div key={i} style={{ display: 'flex', gap: '0.65rem', maxWidth: '86%', alignSelf: m.user ? 'flex-end' : 'flex-start', flexDirection: m.user ? 'row-reverse' : 'row', animation: 'msg-in 0.3s ease' }}>
                <div style={{ width: 30, height: 30, borderRadius: '50%', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', fontWeight: 700, background: m.user ? 'rgba(255,255,255,0.07)' : 'linear-gradient(135deg, var(--accent), var(--accent2))', border: m.user ? '0.5px solid rgba(255,255,255,0.1)' : 'none' }}>
                  {m.user ? 'You' : 'AK'}
                </div>
                <div style={{ background: m.user ? 'rgba(79,127,255,0.12)' : 'rgba(10,10,28,0.9)', border: `0.5px solid ${m.user ? 'rgba(79,127,255,0.3)' : 'rgba(79,127,255,0.1)'}`, borderRadius: m.user ? '18px 4px 18px 18px' : '4px 18px 18px 18px', padding: '0.7rem 1.1rem', fontSize: '0.85rem', lineHeight: 1.7, color: 'var(--text)', whiteSpace: 'pre-wrap' }}>
                  {m.text}
                </div>
              </div>
            ))}

            {loading && (
              <div style={{ display: 'flex', gap: '0.65rem', maxWidth: '86%' }}>
                <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent), var(--accent2))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', fontWeight: 700, flexShrink: 0 }}>AK</div>
                <div style={{ background: 'rgba(10,10,28,0.9)', border: '0.5px solid rgba(79,127,255,0.1)', borderRadius: '4px 18px 18px 18px', padding: '0.9rem 1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  {[0,1,2].map(i => <div key={i} style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--accent)', animationName:'float', animationDuration:'0.9s', animationTimingFunction:'ease-in-out', animationIterationCount:'infinite', animationDelay:`${i*0.18}s`, opacity:0.7 }} />)}
                  <span style={{ fontSize: '0.72rem', color: 'var(--muted)', marginLeft: '0.25rem' }}>thinking…</span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div style={{ padding: '0.9rem 1.25rem', borderTop: '0.5px solid rgba(79,127,255,0.1)', display: 'flex', gap: '0.65rem', alignItems: 'center', background: 'rgba(7,7,22,0.6)' }}>
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && !e.shiftKey && send()} placeholder="Ask me anything…" disabled={loading}
              style={{ flex: 1, background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(79,127,255,0.18)', borderRadius: '100px', color: 'var(--text)', fontFamily: 'Inter, sans-serif', fontSize: '0.85rem', padding: '0.65rem 1.2rem', outline: 'none', transition: 'border-color 0.2s' }}
              onFocus={e => (e.currentTarget as HTMLInputElement).style.borderColor = 'rgba(79,127,255,0.5)'}
              onBlur={e => (e.currentTarget as HTMLInputElement).style.borderColor = 'rgba(79,127,255,0.18)'}
            />
            <button onClick={() => send()} disabled={loading}
              style={{ width: 42, height: 42, borderRadius: '50%', background: loading ? 'var(--muted)' : 'linear-gradient(135deg, var(--accent), var(--accent2))', border: 'none', cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: loading ? 'none' : '0 0 20px rgba(79,127,255,0.4)', flexShrink: 0, transition: 'all 0.2s' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center', marginTop: '2rem' }}>
          {[
            { label: '📧 akshaykadakol0696@gmail.com', href: 'mailto:akshaykadakol0696@gmail.com' },
            { label: '📞 +1 (214) 404-1687', href: 'tel:+12144041687' },
            { label: '💼 LinkedIn', href: 'https://www.linkedin.com/in/akshay-kadakol1996' },
            { label: '⚡ GitHub', href: 'https://github.com/akshaykadakol17-lang' },
          ].map(l => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="glass"
              style={{ fontSize: '0.8rem', color: 'var(--muted)', textDecoration: 'none', padding: '0.55rem 1.25rem', borderRadius: '100px', transition: 'color 0.2s, transform 0.15s', display: 'inline-block' }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color='var(--text)'; (e.currentTarget as HTMLAnchorElement).style.transform='translateY(-2px)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color='var(--muted)'; (e.currentTarget as HTMLAnchorElement).style.transform='translateY(0)'; }}
            >{l.label}</a>
          ))}
        </div>
      </div>
      <style>{`@keyframes msg-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </section>
  );
}
