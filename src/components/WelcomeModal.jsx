import { useState, useEffect } from "react";
import { Volume2, VolumeX, Play, X, Sparkles } from "lucide-react";

export default function WelcomeModal({ onEnter }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem("wm_dismissed");
    if (!dismissed) setVisible(true);
  }, []);

  const dismiss = () => {
    setVisible(false);
    if (onEnter) onEnter();
    sessionStorage.setItem("wm_dismissed", "true");
  };

  if (!visible) return null;

  return (
    <div className="wm-overlay" onClick={dismiss}>
      <div className="wm-modal" onClick={(e) => e.stopPropagation()}>
        <button className="wm-close" onClick={dismiss}><X size={20} /></button>
        <div className="wm-icon">🎬</div>
        <h2 className="wm-title">欢迎来到影讯指南</h2>
        <p className="wm-sub">发现每一部好电影</p>
        <div className="wm-grid">
          <div className="wm-item"><span>🍿</span>实时票房</div>
          <div className="wm-item"><span>🎪</span>全国影院</div>
          <div className="wm-item"><span>⭐</span>影评评分</div>
          <div className="wm-item"><span>🎫</span>在线购票</div>
        </div>
        <button className="wm-btn" onClick={dismiss}><Play size={18} /> 进入影讯世界</button>
      </div>
    </div>
  );
}
