import { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Star, MapPin, ShoppingCart, User } from "lucide-react";
import useMovies from "../hooks/useMovies.jsx";
import useOrders from "../hooks/useOrders.jsx";
import { useCity } from "../context/CityContext.jsx";
import useCinemas from "../hooks/useCinemas.jsx";
import Poster from "../components/Poster.jsx";
import CommentSection from "../components/CommentSection.jsx";
import BookingModal from "../components/BookingModal.jsx";
import { useComments } from "../context/CommentContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function MovieDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const { getMovie } = useMovies();
  const { addOrder } = useOrders();
  const { city } = useCity();
  const { getCinemas } = useCinemas();
  const cityCinemas = getCinemas(city.key);
  const { getMovieAvgRating, getMovieCommentCount } = useComments();
  const movie = getMovie(id);
  const avgRating = getMovieAvgRating(movie?.id);
  const commentCount = getMovieCommentCount(movie?.id);
  const [showBooking, setShowBooking] = useState(false);

  if (!movie) {
    return (
      <div className="not-found">
        <h2>电影未找到</h2>
        <p>抱歉，没有找到该电影的信息。</p>
        <Link to="/">返回首页</Link>
      </div>
    );
  }

  const handleAddToCart = (orderData) => {
    addOrder({ ...orderData, movieId: movie.id });
  };

  return (
    <>
      <div className="movie-detail-hero">
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <Link to="/" className="detail-back-link"><ArrowLeft size={16} /> 返回</Link>
          <div className="movie-detail-layout">
            <div className="detail-poster-wrap">
              <Poster movie={movie} size="400x600" style={{ borderRadius: 16 }} />
            </div>
            <div className="detail-info">
              <h1 className="detail-title">{movie.title}</h1>
              {movie.titleEn && <p className="detail-en">{movie.titleEn}</p>}
              <div className="detail-metrics">
                <div className="detail-metric">
                  <div className="detail-metric-val" style={{ color: "var(--color-star)" }}>
                    <Star size={18} fill="currentColor" /> {movie.rating || "暂无"}
                  </div>
                  <div className="detail-metric-label">评分</div>
                </div>
                {commentCount > 0 && (
                  <div className="detail-metric">
                    <div className="detail-metric-val" style={{ color: "#4ecdc4", fontSize: 20 }}>{avgRating}</div>
                    <div className="detail-metric-label">观众评({commentCount}条)</div>
                  </div>
                )}
                <div className="detail-metric">
                  <div className="detail-metric-val" style={{ color: "white", fontSize: 18 }}>{movie.boxOffice || "-"}</div>
                  <div className="detail-metric-label">票房</div>
                </div>
                <div className="detail-metric">
                  <div className="detail-metric-val" style={{ color: "white", fontSize: 18 }}>{movie.duration}</div>
                  <div className="detail-metric-label">片长</div>
                </div>
              </div>
              <div className="detail-info-rows">
                <div className="detail-info-row"><strong>类型：</strong>{movie.genre?.join(" / ")}</div>
                <div className="detail-info-row"><strong>导演：</strong>{movie.director}</div>
                <div className="detail-info-row"><strong>主演：</strong>{movie.actors?.join(" / ")}</div>
                <div className="detail-info-row"><strong>上映：</strong>{movie.releaseDate}</div>
              </div>
              <div className="detail-synopsis">{movie.synopsis}</div>
              <div className="detail-actions">
                <button className="detail-buy-btn" onClick={() => setShowBooking(true)}>
                  <ShoppingCart size={16} /> 选座购票
                </button>
                <Link to="/profile" className="detail-watch-btn">
                  <User size={16} /> {user ? "我的订单" : "登录查看"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {movie.isNowPlaying && (
        <section className="section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">
                <MapPin size={18} style={{ color: "var(--color-primary)", verticalAlign: "middle", marginRight: 8 }} />
                {city.name}<span>放映</span>影院
              </h2>
              <Link to="/cinemas" className="section-more">查看全部</Link>
            </div>
            <div className="cinema-list">
              {cityCinemas.slice(0, 4).map((cinema, i) => (
                <div key={cinema.id} className="cinema-card" style={{ cursor: "pointer" }}>
                  <div className={"cinema-card-rank " + (i < 3 ? "top" + (i + 1) : "normal")}>{i + 1}</div>
                  <div className="cinema-card-content">
                    <div className="cinema-card-header">
                      <h3 className="cinema-card-name">{cinema.name}</h3>
                      <span className="cinema-card-rating"><Star size={12} fill="var(--color-star)" /> {cinema.rating}</span>
                    </div>
                    <div className="cinema-card-address"><MapPin size={14} /> {cinema.address}</div>
                    <div className="cinema-card-features">
                      {cinema.features.map((f) => <span key={f} className="cinema-card-feature">{f}</span>)}
                    </div>
                  </div>
                  <div className="cinema-card-right">
                    <div className="cinema-card-price">{cinema.todayPrice}<small>起</small></div>
                    <button className="cinema-card-buy" onClick={() => setShowBooking(true)}>购票</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section" style={{ background: "var(--color-surface)" }}>
        <div className="container">
          <CommentSection movieId={movie.id} />
        </div>
      </section>

      {showBooking && (
        <BookingModal movie={movie} onClose={() => setShowBooking(false)} onAddToCart={handleAddToCart} />
      )}
    </>
  );
}
