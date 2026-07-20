import { useState, useRef, useEffect, useCallback } from "react";
import { Music, Play, Pause, SkipBack, SkipForward, Volume2, VolumeX } from "lucide-react";

const PLAYLIST = [
  { title: "Promise", url: "/songs/promise.mp3" },
  { title: "Beauty And A Beat", url: "/songs/beauty_and_a_beat.mp3" },
  { title: "如果呢", url: "/songs/ruguone.mp3" },
];

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [volume, setVolume] = useState(0.4);
  const [showVol, setShowVol] = useState(false);
  const [minimized, setMinimized] = useState(false);

  useEffect(() => {
    const saved = sessionStorage.getItem("mp_state");
    if (saved) {
      try {
        const s = JSON.parse(saved);
        setPlaying(s.playing || false);
        setTrackIndex(s.trackIndex || 0);
        setVolume(s.volume || 0.4);
      } catch {}
    }
  }, []);

  useEffect(() => {
    const audio = new Audio(PLAYLIST[trackIndex].url);
    audio.loop = false;
    audio.volume = volume;
    audioRef.current = audio;
    if (playing) {
      audio.play().catch(() => {});
      audio.addEventListener("ended", () => {
        setTrackIndex((i) => (i + 1) % PLAYLIST.length);
      });
    }
    return () => { audio.pause(); audio.src = ""; };
  }, [trackIndex]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    sessionStorage.setItem("mp_state", JSON.stringify({ playing, trackIndex, volume }));
  }, [playing, trackIndex, volume]);

  const togglePlay = useCallback(() => {
    if (!audioRef.current) return;
    if (playing) { audioRef.current.pause(); setPlaying(false); }
    else { audioRef.current.play().catch(() => {}); setPlaying(true); }
  }, [playing]);

  const prevTrack = useCallback(() => {
    setTrackIndex((i) => (i - 1 + PLAYLIST.length) % PLAYLIST.length);
  }, []);

  const nextTrack = useCallback(() => {
    setTrackIndex((i) => (i + 1) % PLAYLIST.length);
  }, []);

  if (minimized) {
    return (
      <button className="mp-fab" onClick={() => setMinimized(false)} title="打开音乐">
        <Music size={18} />
      </button>
    );
  }

  return (
    <div className={"mp-bar " + (playing ? "playing" : "")}>
      <button className="mp-play-btn" onClick={togglePlay}>
        {playing ? <Pause size={18} /> : <Play size={18} />}
      </button>
      <button className="mp-skip-btn" onClick={prevTrack}><SkipBack size={14} /></button>
      <div className="mp-info">
        <div className="mp-title">{playing ? "♪ " + PLAYLIST[trackIndex].title : "点击播放音乐"}</div>
        <div className="mp-bar-anim">{playing ? [1,2,3].map(i => <span key={i} className="mp-dot" style={{animationDelay:i*0.15+"s"}} />) : ""}</div>
      </div>
      <button className="mp-skip-btn" onClick={nextTrack}><SkipForward size={14} /></button>
      <div className="mp-right">
        <button className="mp-vol-btn" onClick={() => setShowVol(!showVol)}>
          {volume > 0 ? <Volume2 size={14} /> : <VolumeX size={14} />}
        </button>
        {showVol && <div className="mp-vol-pop"><input type="range" min="0" max="1" step="0.05" value={volume} onChange={e => setVolume(parseFloat(e.target.value))} /></div>}
        <button className="mp-min-btn" onClick={() => setMinimized(true)}>—</button>
      </div>
    </div>
  );
}
