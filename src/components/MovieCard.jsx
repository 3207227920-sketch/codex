import { Link } from "react-router-dom";
import Poster from "./Poster.jsx";

export default function MovieCard({ movie }) {
  const isSoon = !movie.isNowPlaying;

  return (
    <Link to={`/movie/${movie.id}`} className="movie-card">
      <div className="movie-card-poster">
        <Poster movie={movie} size="300x450" />
        {isSoon ? (
          <div className="movie-card-rating soon">
            {new Date(movie.releaseDate).toLocaleDateString("zh-CN", { month: "short", day: "numeric" })}上映
          </div>
        ) : movie.rating > 0 ? (
          <div className="movie-card-rating">{movie.rating}分</div>
        ) : null}
      </div>
      <div className="movie-card-body">
        <div className="movie-card-title">{movie.title}</div>
        <div className="movie-card-meta">{movie.genre?.slice(0, 2).join(" / ")}</div>
        {movie.boxOffice && movie.isNowPlaying && (
          <div className="movie-card-box">票房 {movie.boxOffice}</div>
        )}
        <div className="movie-card-tags">
          {movie.genre?.slice(0, 2).map((g) => (
            <span key={g} className="movie-card-tag">{g}</span>
          ))}
        </div>
        {isSoon && movie.wantCount > 0 && (
          <div className="movie-card-want">{movie.wantCount.toLocaleString()}人想看</div>
        )}
      </div>
    </Link>
  );
}
