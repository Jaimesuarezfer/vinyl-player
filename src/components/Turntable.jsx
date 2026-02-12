import './Turntable.css';

export default function Turntable({ isPlaying, trackName }) {
  return (
    <div className="turntable">
      <div className="turntable-base">
        <div className="platter">
          <div className={`vinyl ${isPlaying ? 'spinning' : ''}`}>
            <div className="grooves" />
            <div className="label">
              <div className="label-text">{trackName || 'VINYL'}</div>
              <div className="label-hole" />
            </div>
          </div>
        </div>
        <div className={`tonearm ${isPlaying ? 'playing' : ''}`}>
          <div className="tonearm-base" />
          <div className="tonearm-arm" />
          <div className="tonearm-head" />
        </div>
      </div>
    </div>
  );
}
