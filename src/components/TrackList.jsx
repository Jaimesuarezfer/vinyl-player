import { useState, useRef } from 'react';
import './TrackList.css';

export default function TrackList({ tracks, currentIndex, onSelectTrack, onAddTracks }) {
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files).filter((f) =>
      /\.(mp3|wav)$/i.test(f.name)
    );
    if (files.length > 0) onAddTracks(files);
  };

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      onAddTracks(e.target.files);
      e.target.value = '';
    }
  };

  return (
    <div className="tracklist">
      <h3 className="tracklist-title">Playlist</h3>

      {tracks.length === 0 ? (
        <div
          className={`drop-zone ${dragOver ? 'drag-over' : ''}`}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
        >
          <div className="drop-icon">
            <svg viewBox="0 0 24 24" width="36" height="36" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v4h4v2h-4v4h-2v-4H7v-2h4V7z" />
            </svg>
          </div>
          <p>Drop MP3/WAV files here</p>
          <p className="drop-hint">or click to browse</p>
        </div>
      ) : (
        <>
          <div
            className={`track-items ${dragOver ? 'drag-over' : ''}`}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
          >
            {tracks.map((track, i) => (
              <button
                key={i}
                className={`track-item ${i === currentIndex ? 'active' : ''}`}
                onClick={() => onSelectTrack(i)}
              >
                <span className="track-number">{i + 1}</span>
                <span className="track-name">{track.name}</span>
                {i === currentIndex && <span className="now-playing">&#9835;</span>}
              </button>
            ))}
          </div>
          <button className="add-btn" onClick={() => inputRef.current?.click()}>
            + Add more tracks
          </button>
        </>
      )}

      <input
        ref={inputRef}
        type="file"
        accept=".mp3,.wav"
        multiple
        hidden
        onChange={handleFileChange}
      />
    </div>
  );
}
