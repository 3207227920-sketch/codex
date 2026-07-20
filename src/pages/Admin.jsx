import { useState, useMemo } from "react";
import { Navigate, Link } from "react-router-dom";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from "recharts";
import {
  Film, MessageSquare, Users, Star, TrendingUp, Trash2, LogOut, ArrowLeft,
  Edit3, Plus, Save, X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import { useComments } from "../context/CommentContext.jsx";
import useMovies from "../hooks/useMovies.jsx";
import Poster from "../components/Poster.jsx";

const COLORS = ["#e54847", "#f5a623", "#4ecdc4", "#45b7d1", "#96ceb4", "#ffeaa7", "#dfe6e9", "#a29bfe"];

const emptyMovie = {
  title: "", titleEn: "", rating: 0, genre: [], director: "", actors: [],
  releaseDate: "", duration: "", synopsis: "", isNowPlaying: true, boxOffice: ""
};

const GENRE_OPTIONS = ["动作", "喜剧", "科幻", "动画", "奇幻", "剧情", "悬疑", "冒险", "战争", "运动", "家庭", "犯罪", "灾难", "历史"];

export default function Admin() {
  const { user, isAdmin, logout } = useAuth();
  const { movies, loaded, addMovie, updateMovie, deleteMovie } = useMovies();
  const { getAllComments, deleteComment } = useComments();
  const [activeTab, setActiveTab] = useState("overview");
  const [editingMovie, setEditingMovie] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState(emptyMovie);

  if (!user || !isAdmin) return <Navigate to="/login" replace />;

  if (!loaded) return <div className="loading">加载中...</div>;

  const allComments = useMemo(() => getAllComments(), [getAllComments]);

  const stats = [
    { label: "电影总数", value: movies.length, icon: Film, color: "#667eea" },
    { label: "正在热映", value: movies.filter((m) => m.isNowPlaying).length, icon: TrendingUp, color: "#e54847" },
    { label: "注册用户", value: JSON.parse(localStorage.getItem("all_users") || "[]").length, icon: Users, color: "#4ecdc4" },
    { label: "评论总数", value: allComments.length, icon: MessageSquare, color: "#45b7d1" },
  ];

  const ratingDist = useMemo(() => {
    const dist = {};
    allComments.forEach((c) => { if (c.rating) dist[c.rating] = (dist[c.rating] || 0) + 1; });
    return Object.entries(dist).map(([r, count]) => ({ rating: `${r}分`, count }));
  }, [allComments]);

  const handleEdit = (movie) => {
    setFormData({ ...movie, genre: [...movie.genre] });
    setEditingMovie(movie.id);
    setShowForm(true);
  };

  const handleAdd = () => {
    setFormData({ ...emptyMovie, releaseDate: new Date().toISOString().split("T")[0] });
    setEditingMovie(null);
    setShowForm(true);
  };

  const handleSave = () => {
    if (!formData.title.trim()) return;
    const data = { ...formData };
    if (editingMovie) {
      updateMovie(editingMovie, data);
    } else {
      addMovie(data);
    }
    setShowForm(false);
    setEditingMovie(null);
  };

  const handleDelete = (id, title) => {
    if (window.confirm(`确定要删除《${title}》吗？此操作不可撤销。`)) {
      deleteMovie(id);
    }
  };

  const toggleGenre = (g) => {
    setFormData((prev) => ({
      ...prev,
      genre: prev.genre.includes(g) ? prev.genre.filter((x) => x !== g) : [...prev.genre, g],
    }));
  };

  return (
    <div className="admin-page">
      <div className="admin-sidebar">
        <div className="admin-logo">影讯指南 · 管理后台</div>
        <nav className="admin-nav">
          <button className={`admin-nav-item ${activeTab === "overview" ? "active" : ""}`} onClick={() => setActiveTab("overview")}>
            <TrendingUp size={18} /> 数据概览
          </button>
          <button className={`admin-nav-item ${activeTab === "movies" ? "active" : ""}`} onClick={() => setActiveTab("movies")}>
            <Film size={18} /> 影片管理
          </button>
          <button className={`admin-nav-item ${activeTab === "comments" ? "active" : ""}`} onClick={() => setActiveTab("comments")}>
            <MessageSquare size={18} /> 评论管理
          </button>
        </nav>
        <div className="admin-sidebar-footer">
          <Link to="/" className="admin-back-link"><ArrowLeft size={16} /> 返回前台</Link>
          <button className="admin-logout-btn" onClick={logout}><LogOut size={16} /> 退出登录</button>
        </div>
      </div>

      <div className="admin-main">
        {activeTab === "overview" && (
          <>
            <h2 className="admin-page-title">📊 数据概览</h2>
            <div className="admin-stats-grid">
              {stats.map((s) => (
                <div key={s.label} className="admin-stat-card">
                  <div className="admin-stat-icon" style={{ background: s.color }}><s.icon size={24} /></div>
                  <div className="admin-stat-info">
                    <div className="admin-stat-value">{s.value}</div>
                    <div className="admin-stat-label">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="admin-charts">
              <div className="admin-chart-card">
                <h3>📈 评论评分分布</h3>
                {ratingDist.length > 0 ? (
                  <ResponsiveContainer width="100%" height={280}>
                    <BarChart data={ratingDist}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                      <XAxis dataKey="rating" />
                      <YAxis allowDecimals={false} />
                      <Tooltip />
                      <Bar dataKey="count" fill="#e54847" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="admin-empty-chart">暂无评论数据</div>
                )}
              </div>
              <div className="admin-chart-card">
                <h3>🎯 快速操作</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 12, padding: 16 }}>
                  <button className="admin-quick-btn" onClick={handleAdd}><Plus size={18} /> 添加新电影</button>
                  <Link to="/" className="admin-quick-btn secondary"><Film size={18} /> 查看前台电影</Link>
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === "movies" && (
          <>
            <div className="admin-page-header">
              <h2 className="admin-page-title">🎬 影片管理 <span className="admin-count">({movies.length})</span></h2>
              <button className="admin-add-btn" onClick={handleAdd}><Plus size={16} /> 添加影片</button>
            </div>

            {/* Movie Edit Form */}
            {showForm && (
              <div className="admin-form-overlay" onClick={() => setShowForm(false)}>
                <div className="admin-form-card" onClick={(e) => e.stopPropagation()}>
                  <div className="admin-form-header">
                    <h3>{editingMovie ? "编辑影片" : "添加新影片"}</h3>
                    <button onClick={() => setShowForm(false)}><X size={20} /></button>
                  </div>
                  <div className="admin-form-body">
                    <div className="admin-form-grid">
                      <div className="admin-form-field">
                        <label>影片名称</label>
                        <input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} placeholder="必填" />
                      </div>
                      <div className="admin-form-field">
                        <label>英文名称</label>
                        <input value={formData.titleEn} onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })} />
                      </div>
                      <div className="admin-form-field">
                        <label>评分</label>
                        <input type="number" step="0.1" min="0" max="10" value={formData.rating} onChange={(e) => setFormData({ ...formData, rating: parseFloat(e.target.value) || 0 })} />
                      </div>
                      <div className="admin-form-field">
                        <label>上映日期</label>
                        <input type="date" value={formData.releaseDate} onChange={(e) => setFormData({ ...formData, releaseDate: e.target.value })} />
                      </div>
                      <div className="admin-form-field">
                        <label>片长</label>
                        <input value={formData.duration} onChange={(e) => setFormData({ ...formData, duration: e.target.value })} placeholder="如：148分钟" />
                      </div>
                      <div className="admin-form-field">
                        <label>导演</label>
                        <input value={formData.director} onChange={(e) => setFormData({ ...formData, director: e.target.value })} />
                      </div>
                      <div className="admin-form-field">
                        <label>主演（用 / 分隔）</label>
                        <input value={formData.actors.join(" / ")} onChange={(e) => setFormData({ ...formData, actors: e.target.value.split(" / ").filter(Boolean) })} />
                      </div>
                      <div className="admin-form-field">
                        <label>票房</label>
                        <input value={formData.boxOffice || ""} onChange={(e) => setFormData({ ...formData, boxOffice: e.target.value })} placeholder="如：28.50亿" />
                      </div>
                    </div>
                    <div className="admin-form-field">
                      <label>类型</label>
                      <div className="admin-genre-picker">
                        {GENRE_OPTIONS.map((g) => (
                          <button key={g} className={`admin-genre-btn ${formData.genre.includes(g) ? "active" : ""}`} onClick={() => toggleGenre(g)}>{g}</button>
                        ))}
                      </div>
                    </div>
                    <div className="admin-form-field">
                      <label>状态</label>
                      <div className="admin-status-toggle">
                        <button className={`admin-status-btn ${formData.isNowPlaying ? "active" : ""}`} onClick={() => setFormData({ ...formData, isNowPlaying: true })}>正在热映</button>
                        <button className={`admin-status-btn ${!formData.isNowPlaying ? "active" : ""}`} onClick={() => setFormData({ ...formData, isNowPlaying: false })}>即将上映</button>
                      </div>
                    </div>
                    <div className="admin-form-field">
                      <label>剧情简介</label>
                      <textarea rows={3} value={formData.synopsis} onChange={(e) => setFormData({ ...formData, synopsis: e.target.value })} />
                    </div>
                  </div>
                  <div className="admin-form-footer">
                    <button className="admin-form-cancel" onClick={() => setShowForm(false)}>取消</button>
                    <button className="admin-form-save" onClick={handleSave}><Save size={16} /> {editingMovie ? "保存修改" : "添加影片"}</button>
                  </div>
                </div>
              </div>
            )}

            <div className="admin-movie-table">
              <div className="admin-movie-table-header">
                <span style={{ width: 50 }}>海报</span>
                <span style={{ flex: 2 }}>名称</span>
                <span style={{ flex: 1 }}>类型</span>
                <span style={{ width: 80 }}>状态</span>
                <span style={{ width: 70 }}>评分</span>
                <span style={{ width: 90 }}>票房</span>
                <span style={{ width: 100 }}>操作</span>
              </div>
              {movies.map((m) => (
                <div key={m.id} className="admin-movie-row">
                  <div style={{ width: 50, height: 70, borderRadius: 6, overflow: "hidden" }}>
                    <Poster movie={m} size="100x150" style={{ width: 50, height: 70 }} />
                  </div>
                  <span style={{ flex: 2, fontWeight: 600 }}>{m.title}</span>
                  <span style={{ flex: 1, fontSize: 12, color: "#666" }}>{m.genre?.slice(0, 2).join("/")}</span>
                  <span style={{ width: 80 }} className={m.isNowPlaying ? "status-playing" : "status-soon"}>
                    {m.isNowPlaying ? "热映中" : "即将上映"}
                  </span>
                  <span style={{ width: 70 }}>{m.rating > 0 ? `${m.rating}分` : "暂无"}</span>
                  <span style={{ width: 90, color: "var(--color-primary)", fontWeight: 600 }}>{m.boxOffice || "-"}</span>
                  <span style={{ width: 100, display: "flex", gap: 6 }}>
                    <button className="admin-table-btn edit" onClick={() => handleEdit(m)}><Edit3 size={14} /></button>
                    <button className="admin-table-btn delete" onClick={() => handleDelete(m.id, m.title)}><Trash2 size={14} /></button>
                  </span>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === "comments" && (
          <>
            <h2 className="admin-page-title">💬 评论管理 <span className="admin-count">({allComments.length})</span></h2>
            <div className="admin-comment-list">
              {allComments.length === 0 ? (
                <div className="admin-empty">暂无评论</div>
              ) : (
                allComments.map((c) => (
                  <div key={c.id} className="admin-comment-item">
                    <span className="admin-comment-movie">{movies.find((m) => m.id === c.movieId)?.title || "未知电影"}</span>
                    <span className="admin-comment-user">{c.username}</span>
                    <span className="admin-comment-rating">{c.rating > 0 ? `${c.rating}分` : "未评分"}</span>
                    <span className="admin-comment-text">{c.text}</span>
                    <span className="admin-comment-date">{new Date(c.createdAt).toLocaleString("zh-CN")}</span>
                    <button className="admin-comment-del" onClick={() => deleteComment(c.movieId, c.id)}><Trash2 size={14} /></button>
                  </div>
                ))
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
