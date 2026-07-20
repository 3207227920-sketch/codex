import { Link } from "react-router-dom";
import { Trash2, User } from "lucide-react";
import { useComments } from "../context/CommentContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import RatingStars from "./RatingStars.jsx";
import { useState } from "react";

export default function CommentSection({ movieId }) {
  const { user } = useAuth();
  const { getComments, addComment, deleteComment } = useComments();
  const comments = getComments(movieId);
  const [text, setText] = useState("");
  const [rating, setRating] = useState(0);
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim() || rating === 0) return;
    addComment(movieId, {
      username: user?.name || "匿名用户",
      text: text.trim(),
      rating,
    });
    setText("");
    setRating(0);
    setShowForm(false);
  };

  return (
    <div className="comment-section">
      <div className="comment-header">
        <h3 className="comment-title">🎬 观众评论 <span className="comment-count">({comments.length})</span></h3>
        {user && (
          <button className="comment-write-btn" onClick={() => setShowForm(!showForm)}>
            {showForm ? "取消" : "写评论"}
          </button>
        )}
      </div>

      {!user && (
        <div className="comment-login-hint">
          请 <Link to="/login" style={{ color: "var(--color-primary)", fontWeight: 500 }}>登录</Link> 后发表评论和评分
        </div>
      )}

      {showForm && (
        <form className="comment-form" onSubmit={handleSubmit}>
          <div className="comment-form-row">
            <span className="comment-form-label">评分：</span>
            <RatingStars value={rating} onChange={setRating} size={22} />
            <span className="comment-form-rating-text">{rating > 0 ? `${rating}分` : "请点击星星评分"}</span>
          </div>
          <textarea
            className="comment-textarea"
            placeholder="写下你对这部电影的看法..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
          />
          <button type="submit" className="comment-submit-btn" disabled={!text.trim() || rating === 0}>
            发布评论
          </button>
        </form>
      )}

      <div className="comment-list">
        {comments.length === 0 ? (
          <div className="comment-empty">
            <span style={{ fontSize: 32, display: "block", marginBottom: 8 }}>🎬</span>
            暂无评论，快来写下第一条评论吧！
          </div>
        ) : (
          comments.map((c) => (
            <div key={c.id} className="comment-item">
              <div className="comment-avatar"><User size={18} /></div>
              <div className="comment-body">
                <div className="comment-meta">
                  <span className="comment-username">{c.username}</span>
                  <span className="comment-date">{new Date(c.createdAt).toLocaleDateString("zh-CN")}</span>
                  {user?.role === "admin" && (
                    <button className="comment-delete-btn" onClick={() => deleteComment(movieId, c.id)} title="删除评论">
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
                {c.rating > 0 && (
                  <div className="comment-rating"><RatingStars value={c.rating} readonly size={14} /></div>
                )}
                <p className="comment-text">{c.text}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
