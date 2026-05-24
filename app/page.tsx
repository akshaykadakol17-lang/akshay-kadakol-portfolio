'use client';
import dynamic from 'next/dynamic';
import { useState, useEffect } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import AiChat from './components/AiChat';

const Cursor = dynamic(() => import('./components/Cursor'), { ssr: false });
const ParticleUniverse = dynamic(() => import('./components/ParticleUniverse'), { ssr: false });
const AvatarIntro = dynamic(() => import('./components/AvatarIntro'), { ssr: false });

export default function Page() {
  const [introDone, setIntroDone] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  // Don't render anything until mounted to avoid SSR mismatch
  if (!mounted) return null;

  return (
    <>
      <Cursor />
      <ParticleUniverse />

      {/* Fullscreen video intro — shows first */}
      {!introDone && (
        <AvatarIntro onDone={() => {
          setIntroDone(true);
          // Scroll to top when entering portfolio
          window.scrollTo({ top: 0 });
        }} />
      )}

      {/* Portfolio — underneath, fades in after intro */}
      <div style={{
        opacity: introDone ? 1 : 0,
        transform: introDone ? 'translateY(0)' : 'translateY(20px)',
        transition: 'opacity 1s ease, transform 1s ease',
        pointerEvents: introDone ? 'all' : 'none',
      }}>
        <Nav />
        <main>
          <Hero />
          <Skills />
          <Experience />
          <Projects />
          <Certifications />
          <AiChat />
        </main>
        <footer style={{
          position: 'relative', zIndex: 1,
          padding: '2rem 1.5rem',
          borderTop: '0.5px solid rgba(79,127,255,0.1)',
          textAlign: 'center',
          fontSize: '0.78rem',
          color: 'var(--muted)',
          background: 'rgba(7,7,26,0.6)',
        }}>
          © 2026 Akshay Chikkaiah Kadakol &nbsp;·&nbsp; Built with ☕ &amp; Claude Code &nbsp;·&nbsp;
          <a href="https://www.linkedin.com/in/akshay-kadakol1996" target="_blank" rel="noreferrer" style={{ color: 'var(--accent)', textDecoration: 'none', marginLeft: 4 }}>LinkedIn ↗</a>
        </footer>
      </div>
    </>
  );
}
