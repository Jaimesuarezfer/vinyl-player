import './App.css';
import useAudioPlayer from './hooks/useAudioPlayer';
import Turntable from './components/Turntable';
import Controls from './components/Controls';
import TrackList from './components/TrackList';

function App() {
  const {
    tracks,
    currentIndex,
    isPlaying,
    currentTime,
    duration,
    addTracks,
    togglePlayPause,
    next,
    prev,
    seekTo,
    selectTrack,
  } = useAudioPlayer();

  const currentTrack = currentIndex >= 0 ? tracks[currentIndex] : null;

  return (
    <div className="app">
      <h1 className="app-title">Vinyl</h1>
      <div className="main-layout">
        <div className="left-section">
          <Turntable
            isPlaying={isPlaying}
            trackName={currentTrack?.name}
            trackIndex={currentIndex}
          />
          <Controls
            isPlaying={isPlaying}
            currentTime={currentTime}
            duration={duration}
            onTogglePlayPause={togglePlayPause}
            onPrev={prev}
            onNext={next}
            onSeek={seekTo}
            hasTracks={tracks.length > 0}
          />
        </div>
        <TrackList
          tracks={tracks}
          currentIndex={currentIndex}
          onSelectTrack={selectTrack}
          onAddTracks={addTracks}
        />
      </div>
    </div>
  );
}

export default App;
