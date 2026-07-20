import { useState, useEffect, useRef } from "react";
import { X, Volume2, VolumeX, Play, Music } from "lucide-react";

export default function WelcomeOverlay() {
  const [dismissed, setDismissed] = useState(() => localStorage.getItem("welcome_dismissed") === "true");
  const [musicOn, setMusicOn] = useState(false);
  const [audioContext, setAudioContext] = useState(null);
  const [phase, setPhase] = useState("enter"); // enter, show, exit
  const audioRef = useRef(null);

  useEffect(() => {
    if (dismissed) return;
    const timer = setTimeout(() => setPhase("show"), 100);
    return () => clearTimeout(timer);
  }, [dismissed]);

  // Generate ambient music using Web Audio API
  useEffect(() => {
    if (!musicOn || audioContext) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      setAudioContext(ctx);

      // Create a gentle ambient pad
      const masterGain = ctx.createGain();
      masterGain.gain.value = 0.08;
      masterGain.connect(ctx.destination);

      const osc1 = ctx.createOscillator();
      osc1.type = "sine";
      osc1.frequency.value = 220;
      const oscGain1 = ctx.createGain();
      oscGain1.gain.value = 0.3;
      osc1.connect(oscGain1);
      oscGain1.connect(masterGain);

      const osc2 = ctx.createOscillator();
      osc2.type = "sine";
      osc2.frequency.value = 277.18;
      const oscGain2 = ctx.createGain();
      oscGain2.gain.value = 0.2;
      osc2.connect(oscGain2);
      oscGain2.connect(masterGain);

      const osc3 = ctx.createOscillator();
      osc3.type = "sine";
      osc3.frequency.value = 329.63;
      const oscGain3 = ctx.createGain();
      oscGain3.gain.value = 0.15;
      osc3.connect(oscGain3);
      oscGain3.connect(masterGain);

      osc1.start();
      osc2.start();
      osc3.start();

      // LFO for gentle modulation
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.5;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.15;
      lfo.connect(lfoGain);
      lfoGain.connect(masterGain.gain);
      lfo.start();

      audioRef.current = { ctx, osc1, osc2, osc3, lfo, masterGain };
    } catch (e) {
      console.log("Audio not available");
    }

    return () => {
      if (audioRef.current) {
        try {
          audioRef.current.osc1.stop();
          audioRef.current.osc2.stop();
          audioRef.current.osc3.stop();
          audioRef.current.lfo.stop();
          audioRef.current.ctx.close();
        } catch {}
        audioRef.current = null;
      }
    };
  }, [musicOn, audioContext]);

  const handleEnter = () => {
    setPhase("exit");
    setTimeout(() => {
      setDismissed(true);
      localStorage.setItem("welcome_dismissed", "true");
    }, 600);
  };

  const toggleMusic = () => {
    setMusicOn((prev) => !prev);
    if (audioContext) {
      setAudioContext(null);
    }
  };

  if (dismissed) return null;

  return (
    <div className={`welcome-overlay ${phase}`} onClick={handleEnter}>
      <div className="welcome-bg" />
      <div className="welcome-content" onClick={(e) => e.stopPropagation()}>
        <div className="welcome-logo">
          <div className="welcome-logo-icon">🎬</div>
          <h1 className="welcome-title">影讯指南</h1>
          <p className="welcome-subtitle">发现每一部好电影</p>
        </div>

        <div className="welcome-decorations">
          {["🎬", "🎭", "🌟", "✨", "🎪", "🎨", "🎯", "🎮"].map((e, i) => (
            <span key={i} className="welcome-emoji" style={{ animationDelay: `${i * 0.3}s` }}>{e}</span>
          ))}
        </div>

        <div className="welcome-features">
          <div className="welcome-feature">
            <span className="welcome-feature-icon">🍿</span>
            <span>实时票房排行</span>
          </div>
          <div className="welcome-feature">
            <span className="welcome-feature-icon">🎪</span>
            <span>全国影院覆盖</span>
          </div>
          <div className="welcome-feature">
            <span className="welcome-feature-icon">💬</span>
            <span>影评 & 评分</span>
          </div>
          <div className="welcome-feature">
            <span className="welcome-feature-icon">🎫</span>
            <span>在线选座购票</span>
          </div>
        </div>

        <div className="welcome-actions">
          <button className="welcome-enter-btn" onClick={handleEnter}>
            <Play size={20} /> 进入影讯世界
          </button>
          <button
            className={`welcome-music-btn ${musicOn ? "on" : ""}`}
            onClick={(e) => { e.stopPropagation(); toggleMusic(); }}
          >
            {musicOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
            <span>{musicOn ? "正在播放  · 背景氛围音" : "开启背景音乐"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
