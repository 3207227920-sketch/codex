import { useState, useEffect, useCallback } from "react";
import initialMovies from "../data/movies.json";

const STORAGE_KEY = "movie_data";

export default function useMovies() {
  const [movies, setMovies] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try { setMovies(JSON.parse(saved)); }
      catch { setMovies(initialMovies); }
    } else {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialMovies));
      setMovies(initialMovies);
    }
    setLoaded(true);
  }, []);

  const save = useCallback((data) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, []);

  const addMovie = useCallback((movie) => {
    const newMovie = { ...movie, id: Date.now() };
    setMovies((prev) => {
      const updated = [...prev, newMovie];
      save(updated);
      return updated;
    });
    return newMovie;
  }, [save]);

  const updateMovie = useCallback((id, data) => {
    setMovies((prev) => {
      const updated = prev.map((m) => (m.id === id ? { ...m, ...data } : m));
      save(updated);
      return updated;
    });
  }, [save]);

  const deleteMovie = useCallback((id) => {
    setMovies((prev) => {
      const updated = prev.filter((m) => m.id !== id);
      save(updated);
      return updated;
    });
  }, [save]);

  const getMovie = useCallback((id) => movies.find((m) => m.id === Number(id)), [movies]);
  const nowPlaying = movies.filter((m) => m.isNowPlaying);
  const comingSoon = movies.filter((m) => !m.isNowPlaying);

  return { movies, loaded, addMovie, updateMovie, deleteMovie, getMovie, nowPlaying, comingSoon };
}
