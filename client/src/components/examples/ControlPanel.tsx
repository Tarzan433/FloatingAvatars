import ControlPanel from '../ControlPanel';

export default function ControlPanelExample() {
  return (
    <div className="relative w-full h-96 bg-gray-100 p-4">
      <ControlPanel 
        onPlayPause={(isPlaying) => console.log('Play/Pause:', isPlaying)}
        onReset={() => console.log('Reset triggered')}
      />
    </div>
  );
}