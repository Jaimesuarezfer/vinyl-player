import { useState, useRef, useEffect, useCallback } from 'react';

export default function useAudioPlayer() {
  const audioRef = useRef(new Audio());
  const [tracks, setTracks] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const audio = audioRef.current;

  useEffect(() => {
    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoadedMetadata = () => setDuration(audio.duration);
    const onEnded = () => {
      setCurrentIndex((prev) => {
        const next = prev + 1;
        if (next < tracks.length) return next;
        setIsPlaying(false);
        return prev;
      });
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('ended', onEnded);
    };
  }, [audio, tracks.length]);

  useEffect(() => {
    if (currentIndex >= 0 && currentIndex < tracks.length) {
      audio.src = tracks[currentIndex].url;
      audio.load();
      if (isPlaying) {
        audio.play().catch(() => {});
      }
    }
  }, [currentIndex, tracks, audio]);

  const addTracks = useCallback((files) => {
    const newTracks = Array.from(files).map((file) => ({
      name: file.name.replace(/\.(mp3|wav)$/i, ''),
      url: URL.createObjectURL(file),
    }));
    setTracks((prev) => {
      const updated = [...prev, ...newTracks];
      if (prev.length === 0 && newTracks.length > 0) {
        setCurrentIndex(0);
      }
      return updated;
    });
  }, []);

  const togglePlayPause = useCallback(() => {
    if (currentIndex < 0) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().catch(() => {});
      setIsPlaying(true);
    }
  }, [audio, isPlaying, currentIndex]);

  const next = useCallback(() => {
    if (currentIndex < tracks.length - 1) {
      setCurrentIndex((i) => i + 1);
      setIsPlaying(true);
    }
  }, [currentIndex, tracks.length]);

  const prev = useCallback(() => {
    if (currentTime > 3) {
      audio.currentTime = 0;
    } else if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
      setIsPlaying(true);
    }
  }, [currentIndex, currentTime, audio]);

  const seekTo = useCallback((time) => {
    audio.currentTime = time;
    setCurrentTime(time);
  }, [audio]);

  const selectTrack = useCallback((index) => {
    setCurrentIndex(index);
    setIsPlaying(true);
  }, []);

  return {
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
  };
}
