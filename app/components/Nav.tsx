'use client';
import { useEffect, useState } from 'react';

const links = [
  { label: 'Intro', href: '#intro' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setActive(href);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 500,
      padding: scrolled ? '0.7rem 2.5rem' : '1.2rem 2.5rem',
      background: scrolled ? 'rgba(2,2,10,0.85)' : 'transparent',
      backdropFilter: scrolled ? 'blur(24px)' : 'none',
      borderBottom: scrolled ? '0.5px solid rgba(79,127,255,0.15)' : 'none',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)',
    }}>
      {/* Logo */}
      <a href="#" onClick={e => scrollTo(e, '#intro')} style={{ textDecoration: 'none' }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '1.1rem', letterSpacing: '-0.03em' }}>
          <span className="grad-text">AK</span>
          <span style={{ color: 'var(--accent3)', marginLeft: '1px' }}>.</span>
        </div>
      </a>

      {/* Links */}
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        {links.map(l => (
          <a key={l.href} href={l.href} onClick={e => scrollTo(e, l.href)} style={{
            fontSize: '0.78rem', letterSpacing: '0.08em', textTransform: 'uppercase',
            color: active === l.href ? 'var(--text)' : 'var(--muted)',
            textDecoration: 'none', transition: 'color 0.2s',
            position: 'relative',
          }}>
            {l.label}
            {active === l.href && (
              <span style={{ position: 'absolute', bottom: '-4px', left: 0, right: 0, height: '1px', background: 'var(--accent)', borderRadius: '1px' }} />
            )}
          </a>
        ))}
        <a href="mailto:akshaykadakol0696@gmail.com" className="glow-btn" style={{ padding: '0.45rem 1.25rem', fontSize: '0.78rem' }}>
          Hire Me ✦
        </a>
      </div>
    </nav>
  );
}
