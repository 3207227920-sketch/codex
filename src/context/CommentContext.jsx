import { createContext, useContext, useState, useEffect, useCallback } from "react";

const CommentContext = createContext(null);

export function CommentProvider({ children }) {
  const [comments, setComments] = useState({});

  useEffect(() => {
    const saved = localStorage.getItem("movie_comments");
    if (saved) {
      try { setComments(JSON.parse(saved)); } catch {}
    }
  }, []);

  const save = useCallback((data) => {
    localStorage.setItem("movie_comments", JSON.stringify(data));
  }, []);

  const getComments = useCallback((movieId) => {
    return comments[movieId] || [];
  }, [comments]);

  const addComment = useCallback((movieId, { username, text, rating }) => {
    setComments((prev) => {
      const movieComments = prev[movieId] || [];
      const newComment = {
        id: Date.now(),
        username: username || "匿名用户",
        text,
        rating,
        createdAt: new Date().toISOString(),
      };
      const updated = { ...prev, [movieId]: [...movieComments, newComment] };
      save(updated);
      return updated;
    });
  }, [save]);

  const deleteComment = useCallback((movieId, commentId) => {
    setComments((prev) => {
      const movieComments = (prev[movieId] || []).filter((c) => c.id !== commentId);
      const updated = { ...prev, [movieId]: movieComments };
      save(updated);
      return updated;
    });
  }, [save]);

  const getMovieAvgRating = useCallback((movieId) => {
    const movieComments = comments[movieId] || [];
    if (movieComments.length === 0) return null;
    const sum = movieComments.reduce((acc, c) => acc + (c.rating || 0), 0);
    return (sum / movieComments.length).toFixed(1);
  }, [comments]);

  const getMovieCommentCount = useCallback((movieId) => {
    return (comments[movieId] || []).length;
  }, [comments]);

  const getAllComments = useCallback(() => {
    const all = [];
    for (const [movieId, cmts] of Object.entries(comments)) {
      cmts.forEach((c) => all.push({ ...c, movieId: Number(movieId) }));
    }
    return all.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [comments]);

  return (
    <CommentContext.Provider value={{ getComments, addComment, deleteComment, getMovieAvgRating, getMovieCommentCount, getAllComments }}>
      {children}
    </CommentContext.Provider>
  );
}

export const useComments = () => useContext(CommentContext);
