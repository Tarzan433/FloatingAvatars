import { Button } from '@/components/ui/button';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useState } from 'react';

interface ControlPanelProps {
  onPlayPause?: (isPlaying: boolean) => void;
  onReset?: () => void;
}

export default function ControlPanel({ onPlayPause, onReset }: ControlPanelProps) {
  const [isPlaying, setIsPlaying] = useState(true);

  const handlePlayPause = () => {
    const newPlayState = !isPlaying;
    setIsPlaying(newPlayState);
    onPlayPause?.(newPlayState);
    console.log(newPlayState ? 'Animation resumed' : 'Animation paused');
  };

  const handleReset = () => {
    onReset?.();
    console.log('Animation reset triggered');
  };

  return (
    <div className="fixed top-2 right-2 sm:top-4 sm:right-4 
                    flex gap-1 sm:gap-2 
                    bg-white/80 backdrop-blur-sm rounded-lg 
                    p-1 sm:p-2 shadow-lg border
                    z-10">
      <Button
        size="sm"
        variant="ghost"
        onClick={handlePlayPause}
        className="text-xs sm:text-sm px-2 sm:px-3 h-8 sm:h-9 touch-manipulation"
        data-testid="button-play-pause"
      >
        {isPlaying ? (
          <>
            <Pause className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline ml-1">Pause</span>
          </>
        ) : (
          <>
            <Play className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline ml-1">Play</span>
          </>
        )}
      </Button>
      <Button
        size="sm"
        variant="ghost"
        onClick={handleReset}
        className="text-xs sm:text-sm px-2 sm:px-3 h-8 sm:h-9 touch-manipulation"
        data-testid="button-reset"
      >
        <RotateCcw className="w-3 h-3 sm:w-4 sm:h-4" />
        <span className="hidden sm:inline ml-1">Reset</span>
      </Button>
    </div>
  );
}
