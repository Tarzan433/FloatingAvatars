import { useEffect, useRef, useState } from 'react';

export default function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showButton, setShowButton] = useState(true);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const tryAutoplay = async () => {
      try {
        audio.volume = 1;
        await audio.play();
        setIsPlaying(true);
        return true;
      } catch (error) {
        setIsPlaying(false);
        return false;
      }
    };

    // Try autoplay immediately
    const attemptAutoplay = async () => {
      const success = await tryAutoplay();
      
      if (!success) {
        // If autoplay failed, start on first interaction
        const handleFirstInteraction = async () => {
          if (audio.paused) {
            audio.volume = 1;
            try {
              await audio.play();
              setIsPlaying(true);
            } catch (err) {
              console.log('Play failed:', err);
            }
          }
        };

        // Listen for any click or key press
        const clickHandler = () => handleFirstInteraction();
        const keyHandler = () => handleFirstInteraction();
        
        document.addEventListener('click', clickHandler, { once: true, capture: true });
        document.addEventListener('keydown', keyHandler, { once: true, capture: true });
      }
    };

    attemptAutoplay();

    // Listen to audio events to sync state
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
    };
  }, []);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      const fadeOut = setInterval(() => {
        if (audio.volume > 0.1) {
          audio.volume = Math.max(0, audio.volume - 0.1);
        } else {
          clearInterval(fadeOut);
          audio.pause();
          audio.volume = 1;
        }
      }, 50);
      setIsPlaying(false);
    } else {
      audio.volume = 0;
      try {
        await audio.play();
        const fadeIn = setInterval(() => {
          if (audio.volume < 0.9) {
            audio.volume = Math.min(1, audio.volume + 0.1);
          } else {
            clearInterval(fadeIn);
            audio.volume = 1;
          }
        }, 50);
        setIsPlaying(true);
      } catch (error) {
        console.error('Error playing audio:', error);
      }
    }
  };

  return (
    <>
      <audio ref={audioRef} loop autoPlay>
        <source src="/Chog Lore.mp3" type="audio/mpeg" />
      </audio>

      {showButton && (
        <button
          onClick={toggleMusic}
          data-testid="button-toggle-music"
          className="fixed bottom-6 right-6 px-6 py-3 bg-white/10 backdrop-blur-md text-white rounded-full border border-white/20 shadow-lg hover:bg-white/20 transition-all duration-300 animate-float"
          style={{
            animation: 'float 3s ease-in-out infinite',
            boxShadow: '0 0 20px rgba(255, 255, 255, 0.3), 0 0 40px rgba(255, 255, 255, 0.2)'
          }}
        >
          {isPlaying ? '⏸ Pause Music' : '🎵 Play Music'}
        </button>
      )}

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
      `}</style>
    </>
  );
}
