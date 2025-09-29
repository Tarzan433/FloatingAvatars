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
    <div className="fixed top-4 right-4 flex gap-2 bg-white/80 backdrop-blur-sm rounded-lg p-2 shadow-lg border">
      <Button
        size="sm"
        variant="ghost"
        onClick={handlePlayPause}
        data-testid="button-play-pause"
      >
        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        {isPlaying ? 'Pause' : 'Play'}
      </Button>
      <Button
        size="sm"
        variant="ghost"
        onClick={handleReset}
        data-testid="button-reset"
      >
        <RotateCcw className="w-4 h-4" />
        Reset
      </Button>
    </div>
  );
}