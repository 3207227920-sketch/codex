import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, TrendingUp, Calendar, Star, MapPin, Film, Gift } from "lucide-react";
import useMovies from "../hooks/useMovies.jsx";
import MovieCard from "../components/MovieCard.jsx";
import Hero from "../components/Hero.jsx";

export default function Home() {
  const { movies, nowPlaying, comingSoon } = useMovies();
  const [activeTab, setActiveTab] = useState("now");
  const displayMovies = activeTab === "now" ? nowPlaying : comingSoon;
  const topBoxOffice = useMemo(
    () => [...nowPlaying].sort((a, b) => {
      const parseBO = (s) => parseFloat((s || "0").replace("亿", "").replace("待上映", "0"));
      return parseBO(b.boxOffice) - parseBO(a.boxOffice);
    }),
    [nowPlaying]
  );

  return (
    <>
      <Hero movies={nowPlaying} />

      {/* 票房排行 */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <TrendingUp size={20} style={{ color: "var(--color-primary)", verticalAlign: "middle", marginRight: 8 }} />
              🏆 票房<span>排行</span>
            </h2>
            <Link to="/cinemas" className="section-more">附近影院 <ChevronRight size={16} /></Link>
          </div>
          <div className="boxoffice-list">
            {topBoxOffice.slice(0, 5).map((movie, i) => (
              <Link to={`/movie/${movie.id}`} key={movie.id} className="boxoffice-item">
                <span className={`boxoffice-rank ${i < 3 ? "top" : ""}`}>
                  {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : i + 1}
                </span>
                <div className="boxoffice-poster-mini">
                  <span>{movie.title.charAt(0)}</span>
                </div>
                <div className="boxoffice-info">
                  <span className="boxoffice-title">{movie.title}</span>
                  <span className="boxoffice-rating"><Star size={12} fill="var(--color-star)" /> {movie.rating}分</span>
                </div>
                <div className="boxoffice-box">{movie.boxOffice}</div>
                <div className="boxoffice-bar-wrap">
                  <div className="boxoffice-bar" style={{ width: `${100 - i * 15}%` }} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 全部影片 */}
      <section className="section" style={{ background: "var(--color-surface)" }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <Film size={20} style={{ color: "var(--color-primary)", verticalAlign: "middle", marginRight: 8 }} />
              全部<span>影片</span>
            </h2>
            <div style={{ fontSize: 13, color: "var(--color-text-light)" }}>
              {nowPlaying.length}部热映 · {comingSoon.length}部待映
            </div>
          </div>
          <div className="tabs">
            {["now", "soon"].map((tab) => (
              <button key={tab} className={`tab-btn ${activeTab === tab ? "active" : ""}`} onClick={() => setActiveTab(tab)}>
                {tab === "now" ? "🎬 正在热映" : "⏳ 即将上映"}
              </button>
            ))}
          </div>
          <div className="movie-grid">
            {displayMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </div>
      </section>

      {/* 快速入口 */}
      <section className="section">
        <div className="container">
          <div className="quick-links">
            <Link to="/cinemas" className="quick-link-card" style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}>
              <MapPin size={32} />
              <span>📍 附近影院</span>
              <small>长沙 · 实时地图查看</small>
            </Link>
            <Link to="/profile" className="quick-link-card" style={{ background: "linear-gradient(135deg, #e54847 0%, #c93a2e 100%)" }}>
              <Gift size={32} />
              <span>🎫 我的订单</span>
              <small>购票记录 & 管理</small>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
