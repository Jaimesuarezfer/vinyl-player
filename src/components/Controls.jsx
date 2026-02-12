import './Controls.css';

function formatTime(seconds) {
  if (!seconds || !isFinite(seconds)) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function Controls({
  isPlaying,
  currentTime,
  duration,
  onTogglePlayPause,
  onPrev,
  onNext,
  onSeek,
  hasTracks,
}) {
  return (
    <div className="controls">
      <div className="controls-buttons">
        <button className="ctrl-btn" onClick={onPrev} disabled={!hasTracks} title="Previous">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
            <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
          </svg>
        </button>
        <button className="ctrl-btn play-btn" onClick={onTogglePlayPause} disabled={!hasTracks} title={isPlaying ? 'Pause' : 'Play'}>
          {isPlaying ? (
            <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
              <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>
        <button className="ctrl-btn" onClick={onNext} disabled={!hasTracks} title="Next">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
            <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
          </svg>
        </button>
      </div>
      <div className="controls-progress">
        <span className="time">{formatTime(currentTime)}</span>
        <input
          type="range"
          className="progress-bar"
          min={0}
          max={duration || 0}
          step={0.1}
          value={currentTime}
          onChange={(e) => onSeek(Number(e.target.value))}
          disabled={!hasTracks}
        />
        <span className="time">{formatTime(duration)}</span>
      </div>
    </div>
  );
}
