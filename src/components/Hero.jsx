import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import Poster from "./Poster.jsx";

const gradients = [
  "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
  "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
  "linear-gradient(135deg, #000428 0%, #004e92 100%)",
  "linear-gradient(135deg, #1c0c1c 0%, #3a1c3a 100%)",
  "linear-gradient(135deg, #0a1628 0%, #152844 100%)",
];

export default function Hero({ movies }) {
  const [current, setCurrent] = useState(0);
  const len = movies.length;

  useEffect(() => {
    if (len === 0) return;
    const timer = setInterval(() => setCurrent((p) => (p + 1) % len), 4500);
    return () => clearInterval(timer);
  }, [len]);

  if (len === 0) return null;

  const prev = () => setCurrent((p) => (p - 1 + len) % len);
  const next = () => setCurrent((p) => (p + 1) % len);

  return (
    <section className="hero-carousel-section">
      <div className="hero-carousel">
        {movies.map((movie, i) => (
          <Link
            to={`/movie/${movie.id}`}
            key={movie.id}
            className={`hero-slide ${i === current ? "active" : ""}`}
            style={{ background: gradients[i % gradients.length] }}
          >
            <div className="hero-slide-overlay" />
            <div className="hero-slide-content">
              <div className="hero-slide-poster">
                <Poster movie={movie} size="300x450" style={{ borderRadius: 12 }} />
              </div>
              <div className="hero-slide-info">
                <div className="hero-slide-badge">🎬 热映中</div>
                <h2 className="hero-slide-title">{movie.title}</h2>
                <p className="hero-slide-en">{movie.titleEn}</p>
                <div className="hero-slide-meta">
                  <span className="hero-slide-rating">
                    <Star size={16} fill="currentColor" /> {movie.rating}分
                  </span>
                  <span className="hero-slide-divider">|</span>
                  <span>{movie.genre?.slice(0, 2).join(" / ")}</span>
                  <span className="hero-slide-divider">|</span>
                  <span>{movie.duration}</span>
                </div>
                <p className="hero-slide-desc">{movie.synopsis?.slice(0, 90)}...</p>
                <div className="hero-slide-actions">
                  <span className="hero-slide-buy">立即购票 <ChevronRight size={16} /></span>
                  <span className="hero-slide-trailer">预告片</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
        <button className="hero-nav hero-nav-prev" onClick={prev}><ChevronLeft size={24} /></button>
        <button className="hero-nav hero-nav-next" onClick={next}><ChevronRight size={24} /></button>
        <div className="hero-dots">
          {movies.map((_, i) => (
            <button key={i} className={`hero-dot ${i === current ? "active" : ""}`} onClick={() => setCurrent(i)} />
          ))}
        </div>
      </div>
    </section>
  );
}
