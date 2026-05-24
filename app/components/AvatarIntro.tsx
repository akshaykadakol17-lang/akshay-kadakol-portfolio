'use client';
import { useEffect, useRef, useState } from 'react';

export default function AvatarIntro({ onDone }: { onDone: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [showEnter, setShowEnter] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onTime = () => {
      if (video.duration) setProgress((video.currentTime / video.duration) * 100);
      if (video.duration && video.currentTime / video.duration > 0.85) setShowEnter(true);
    };
    const onEnd = () => setShowEnter(true);
    video.addEventListener('timeupdate', onTime);
    video.addEventListener('ended', onEnd);
    return () => {
      video.removeEventListener('timeupdate', onTime);
      video.removeEventListener('ended', onEnd);
    };
  }, []);

  const handlePlay = () => {
    setStarted(true);
    videoRef.current?.play().catch(() => {});
    // Sync bg video
    if (bgVideoRef.current) {
      bgVideoRef.current.currentTime = 0;
      bgVideoRef.current.play().catch(() => {});
    }
  };

  const handleSkip = () => {
    videoRef.current?.pause();
    bgVideoRef.current?.pause();
    onDone();
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000,
      background: '#0a0806',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden',
    }}>

      {/* BG VIDEO — blurred, covers entire screen, fills black sides */}
      <video
        ref={bgVideoRef}
        src="/intro.mp4"
        playsInline
        muted
        loop
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center center',
          zIndex: 0,
          filter: 'blur(32px) brightness(0.4) saturate(1.5)',
          transform: 'scale(1.1)',
        }}
      />

      {/* MAIN VIDEO — sharp, full height, centered */}
      <video
        ref={videoRef}
        src="/intro.mp4"
        playsInline
        style={{
          position: 'relative',
          zIndex: 2,
          height: '100%',
          width: 'auto',
          maxWidth: '100vw',
          objectFit: 'contain',
          display: 'block',
        }}
      />

      {/* Subtle vignette overlay */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 3,
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, transparent 20%, transparent 75%, rgba(0,0,0,0.65) 100%)',
        pointerEvents: 'none',
      }} />

      {/* TOP — name + title */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        padding: '1.75rem 2rem 0',
        textAlign: 'center', zIndex: 4,
        opacity: started ? 1 : 0,
        transition: 'opacity 1.2s ease 0.3s',
      }}>
        <div style={{
          fontFamily: "'Syne', sans-serif", fontWeight: 800,
          fontSize: 'clamp(1.8rem,4.5vw,3rem)',
          letterSpacing: '-0.03em', lineHeight: 1.05,
          background: 'linear-gradient(135deg, #4f7fff 0%, #a259ff 50%, #00f5c4 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>Akshay Kadakol</div>
        <div style={{
          fontSize: 'clamp(0.72rem,1.6vw,0.9rem)',
          color: 'rgba(255,255,255,0.7)',
          marginTop: '0.25rem', letterSpacing: '0.05em',
        }}>
          Software Engineer &nbsp;·&nbsp; AI Builder &nbsp;·&nbsp; Cloud Architect &nbsp;·&nbsp; Salesforce Dev
        </div>
      </div>

      {/* CENTER — play button (before start) */}
      {!started && (
        <button
          onClick={handlePlay}
          style={{
            position: 'absolute', zIndex: 5,
            width: 88, height: 88, borderRadius: '50%',
            background: 'rgba(255,255,255,0.12)',
            backdropFilter: 'blur(16px)',
            border: '1.5px solid rgba(255,255,255,0.4)',
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 50px rgba(79,127,255,0.5), 0 0 100px rgba(79,127,255,0.2)',
            transition: 'transform 0.2s, background 0.2s',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1.12)';
            (e.currentTarget as HTMLButtonElement).style.background = 'rgba(79,127,255,0.35)';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)';
            (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.12)';
          }}
        >
          <svg width="30" height="30" viewBox="0 0 24 24" fill="white" style={{ marginLeft: 4 }}>
            <path d="M8 5v14l11-7z"/>
          </svg>
        </button>
      )}

      {/* BOTTOM — progress + buttons */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        padding: '0 2rem 2.5rem',
        zIndex: 5,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem',
      }}>
        {/* Progress bar */}
        {started && (
          <div style={{ width: '100%', maxWidth: 500 }}>
            <div style={{ height: 2, background: 'rgba(255,255,255,0.1)', borderRadius: '100px', overflow: 'hidden' }}>
              <div style={{
                height: '100%',
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #4f7fff, #a259ff, #00f5c4)',
                borderRadius: '100px',
                transition: 'width 0.3s linear',
              }} />
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          {showEnter && (
            <button
              onClick={onDone}
              style={{
                background: 'linear-gradient(135deg, #4f7fff, #a259ff)',
                border: 'none', color: 'white',
                padding: '0.85rem 2.8rem', borderRadius: '100px',
                fontSize: '1rem', fontWeight: 600,
                cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                boxShadow: '0 0 40px rgba(79,127,255,0.6)',
                letterSpacing: '0.02em',
                animation: 'fadeUp 0.6s ease both',
              }}
            >
              Enter Portfolio →
            </button>
          )}
          <button
            onClick={handleSkip}
            style={{
              background: 'rgba(0,0,0,0.45)',
              backdropFilter: 'blur(10px)',
              border: '0.5px solid rgba(255,255,255,0.2)',
              color: 'rgba(255,255,255,0.65)',
              padding: '0.85rem 1.8rem', borderRadius: '100px',
              fontSize: '0.88rem', cursor: 'pointer',
              fontFamily: 'Inter, sans-serif',
              transition: 'color 0.2s, border-color 0.2s',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.color = 'white';
              (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.5)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.65)';
              (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.2)';
            }}
          >
            Skip →
          </button>
        </div>

        {!started && (
          <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.06em' }}>
            🔊 Turn volume up for best experience
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
