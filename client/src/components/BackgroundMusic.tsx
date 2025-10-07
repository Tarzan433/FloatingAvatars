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

    const attemptAutoplay = async () => {
      const success = await tryAutoplay();
      
      if (!success) {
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

        const clickHandler = () => handleFirstInteraction();
        const keyHandler = () => handleFirstInteraction();
        
        document.addEventListener('click', clickHandler, { once: true, capture: true });
        document.addEventListener('keydown', keyHandler, { once: true, capture: true });
      }
    };

    attemptAutoplay();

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
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 
                     px-3 py-2 sm:px-6 sm:py-3
                     text-xs sm:text-sm
                     bg-white/10 backdrop-blur-md text-white 
                     rounded-full border border-white/20 shadow-lg 
                     hover:bg-white/20 active:bg-white/30
                     transition-all duration-300 
                     animate-float
                     touch-manipulation select-none
                     z-10"
          style={{
            animation: 'float 3s ease-in-out infinite',
            boxShadow: '0 0 20px rgba(255, 255, 255, 0.3), 0 0 40px rgba(255, 255, 255, 0.2)'
          }}
        >
          <span className="inline sm:hidden">{isPlaying ? '⏸' : '🎵'}</span>
          <span className="hidden sm:inline">{isPlaying ? '⏸ Pause Music' : '🎵 Play Music'}</span>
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
