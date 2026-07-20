import { useRef, useEffect } from "react";

const GRADIENTS = [
  ["#667eea", "#764ba2"], ["#f093fb", "#f5576c"], ["#4facfe", "#00f2fe"],
  ["#43e97b", "#38f9d7"], ["#fa709a", "#fee140"], ["#a18cd1", "#fbc2eb"],
  ["#fccb90", "#d57eeb"], ["#e0c3fc", "#8ec5fc"], ["#f5576c", "#ffd452"],
  ["#85ffbd", "#fffb7d"], ["#a8edea", "#fed6e3"], ["#ffecd2", "#fcb69f"],
  ["#667eea", "#43e97b"], ["#4facfe", "#43e97b"], ["#fa709a", "#a18cd1"],
  ["#f093fb", "#4facfe"], ["#43e97b", "#667eea"], ["#764ba2", "#f5576c"],
];

export default function Poster({ movie, className = "", style = {} }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width = 400;
    const h = canvas.height = 600;
    const colors = GRADIENTS[(movie.id - 1) % GRADIENTS.length];

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, colors[0]);
    grad.addColorStop(0.5, colors[1]);
    grad.addColorStop(1, "#1a1a2e");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 5; i++) {
      const x = Math.sin(i * 1.3 + movie.id) * w * 0.3 + w * 0.5;
      const y = Math.cos(i * 1.7 + movie.id) * h * 0.25 + h * 0.35;
      const r = 60 + i * 20;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255," + (0.03 + i * 0.01) + ")";
      ctx.fill();
    }

    // Cinematic bars
    ctx.fillStyle = "rgba(0,0,0,0.4)";
    ctx.fillRect(0, 0, w, 80);
    ctx.fillRect(0, h - 100, w, 100);

    // Film strip
    for (let i = 0; i < 12; i++) {
      const x = (i / 11) * w;
      ctx.fillStyle = "rgba(255,255,255,0.08)";
      ctx.fillRect(x, 10, 16, 12);
      ctx.fillRect(x, h - 22, 16, 12);
    }

    // Title
    ctx.fillStyle = "white";
    ctx.font = "bold " + (movie.title.length > 8 ? 26 : 30) + "px \"PingFang SC\",\"Microsoft YaHei\",sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(0,0,0,0.5)";
    ctx.shadowBlur = 8;
    ctx.fillText(movie.title, w / 2, 48);
    ctx.shadowBlur = 0;

    // Genre
    if (movie.genre) {
      ctx.font = "13px \"PingFang SC\",sans-serif";
      ctx.fillStyle = "rgba(255,255,255,0.7)";
      ctx.textAlign = "center";
      ctx.fillText(movie.genre.slice(0, 3).join(" · "), w / 2, 115);
    }

    // Rating
    if (movie.rating > 0) {
      ctx.font = "bold 16px sans-serif";
      ctx.fillStyle = "#f5a623";
      ctx.textAlign = "center";
      ctx.fillText("★ " + movie.rating, w / 2, h - 28);
    }

    // Box office or release date
    if (movie.isNowPlaying && movie.boxOffice) {
      ctx.font = "14px sans-serif";
      ctx.fillStyle = "rgba(255,255,255,0.6)";
      ctx.textAlign = "center";
      ctx.fillText("票房 " + movie.boxOffice, w / 2, h - 52);
    } else if (!movie.isNowPlaying) {
      ctx.font = "14px sans-serif";
      ctx.fillStyle = "rgba(255,255,255,0.6)";
      ctx.textAlign = "center";
      ctx.fillText("\u{1F3AC}" + movie.releaseDate + " 上映", w / 2, h - 52);
    }
  }, [movie]);

  return (
    <div className={"poster-wrapper " + className}
         style={{ position: "relative", overflow: "hidden", borderRadius: 12, ...style }}>
      <canvas ref={canvasRef} width={400} height={600}
              style={{ width: "100%", height: "100%", display: "block" }} />
    </div>
  );
}

