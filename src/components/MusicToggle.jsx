import { useEffect, useRef, useState } from 'react';
import { Music, Pause } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { asset } from '../utils/content';

/**
 * Optional background music. Renders nothing unless `music.enabled` is true
 * in siteConfig.js. Music never autoplays: it starts only when pressed.
 */
export default function MusicToggle() {
  const { enabled, src, label } = siteConfig.music;
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => () => audioRef.current?.pause(), []);

  if (!enabled || !src || unavailable) return null;

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }
    try {
      audio.volume = 0.5;
      await audio.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={asset(src)} loop preload="none" onError={() => setUnavailable(true)} />
      <button
        type="button"
        className="icon-button music-toggle"
        aria-pressed={playing}
        aria-label={playing ? `Pause ${label}` : `Play ${label}`}
        onClick={toggle}
      >
        {playing ? <Pause size={18} aria-hidden="true" /> : <Music size={18} aria-hidden="true" />}
      </button>
    </>
  );
}
