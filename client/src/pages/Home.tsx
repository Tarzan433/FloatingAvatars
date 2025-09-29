import FloatingAvatarsContainer from '@/components/FloatingAvatarsContainer';
import ControlPanel from '@/components/ControlPanel';

export default function Home() {
  const handlePlayPause = (isPlaying: boolean) => {
    // TODO: Implement animation pause/resume functionality
    console.log('Animation', isPlaying ? 'resumed' : 'paused');
  };

  const handleReset = () => {
    // TODO: Implement animation reset functionality
    console.log('Animation reset');
    window.location.reload(); // Simple reset for now
  };

  return (
    <div className="relative">
      <FloatingAvatarsContainer />
      <ControlPanel 
        onPlayPause={handlePlayPause}
        onReset={handleReset}
      />
    </div>
  );
}