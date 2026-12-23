import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import music from '@/assets/music.asset.json';

export function MusicDock() {
  const audio = useRef<HTMLAudioElement>(null);
  const [attempted, setAttempted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    const element = audio.current;
    if (!element) return;

    element.volume = 0.5;

    const tryPlay = async () => {
      try {
        await element.play();
        console.log('Music playing');
        setIsPlaying(true);
        setShowPrompt(false);
      } catch (error) {
        console.log('Autoplay blocked, showing prompt');
        setShowPrompt(true);
      }
    };

    // Try immediate autoplay
    if (!attempted) {
      setAttempted(true);
      setTimeout(() => {
        void tryPlay();
      }, 1000);

      // Show prompt after 3 seconds if still not playing
      setTimeout(() => {
        if (element.paused) {
          setShowPrompt(true);
        }
      }, 3000);
    }

    // Set up event listeners for user interaction
    const onInteraction = async () => {
      if (element.paused) {
        await tryPlay();
      }
    };

    // Listen to multiple interaction types
    const events = ['click', 'touchstart', 'touchend', 'scroll', 'keydown', 'mousemove'];
    events.forEach(event => {
      document.addEventListener(event, onInteraction, { once: true, passive: true });
    });

    // Listen to play/pause events
    element.addEventListener('play', () => setIsPlaying(true));
    element.addEventListener('pause', () => setIsPlaying(false));

    return () => {
      events.forEach(event => {
        document.removeEventListener(event, onInteraction);
      });
      element.removeEventListener('play', () => setIsPlaying(true));
      element.removeEventListener('pause', () => setIsPlaying(false));
    };
  }, [attempted]);

  const handlePromptClick = async () => {
    const element = audio.current;
    if (element) {
      try {
        await element.play();
        setIsPlaying(true);
        setShowPrompt(false);
      } catch (error) {
        console.error('Failed to play:', error);
      }
    }
  };

  return (
    <>
      <audio 
        ref={audio} 
        src={music.url} 
        loop 
        preload="auto"
        playsInline
        crossOrigin="anonymous"
      />
      
      {showPrompt && !isPlaying && (
        <button
          onClick={handlePromptClick}
          style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            zIndex: 9999,
            backgroundColor: 'var(--primary)',
            color: 'white',
            border: 'none',
            borderRadius: '50%',
            width: '60px',
            height: '60px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            cursor: 'pointer',
            animation: 'pulse 2s infinite',
          }}
          aria-label="Play music"
        >
          <VolumeX size={28} />
        </button>
      )}
      
      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
      `}</style>
    </>
  );
}
