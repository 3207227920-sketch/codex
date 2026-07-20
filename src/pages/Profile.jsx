import { useState } from "react";
import { Navigate, Link } from "react-router-dom";
import { ShoppingCart, CreditCard, RotateCcw, Trash2, User, Package, Calendar, MapPin, Clock, X } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import useOrders from "../hooks/useOrders.jsx";
import useMovies from "../hooks/useMovies.jsx";
import Poster from "../components/Poster.jsx";

export default function Profile() {
  const { user, logout } = useAuth();
  const { movies } = useMovies();
  const { orders, addOrder, updateOrderStatus, removeOrder, cartOrders, purchasedOrders, refundedOrders } = useOrders();
  const [tab, setTab] = useState("purchased");

  if (!user) return <Navigate to="/login" replace />;

  const tabs = [
    { key: "purchased", label: "已购买", icon: CreditCard, count: purchasedOrders.length },
    { key: "cart", label: "购物车", icon: ShoppingCart, count: cartOrders.length },
    { key: "refunded", label: "已退款", icon: RotateCcw, count: refundedOrders.length },
  ];

  const currentOrders = tab === "purchased" ? purchasedOrders : tab === "cart" ? cartOrders : refundedOrders;

  return (
    <div className="profile-page">
      <div className="profile-banner">
        <div className="container">
          <div className="profile-user">
            <div className="profile-avatar"><User size={32} /></div>
            <div>
              <h2 className="profile-name">{user.name}</h2>
              <p className="profile-role">{user.role === "admin" ? "管理员" : "普通用户"} · {user.username}</p>
            </div>
            <Link to="/" className="profile-back-link">← 返回首页</Link>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="profile-tabs">
          {tabs.map((t) => (
            <button key={t.key} className={`profile-tab ${tab === t.key ? "active" : ""}`} onClick={() => setTab(t.key)}>
              <t.icon size={16} />
              {t.label}
              <span className="profile-tab-count">{t.count}</span>
            </button>
          ))}
        </div>

        <div className="profile-orders">
          {currentOrders.length === 0 ? (
            <div className="profile-empty">
              <Package size={48} />
              <p>{tab === "cart" ? "购物车是空的，快去选座购票吧！" : tab === "purchased" ? "还没有购买记录" : "没有退款记录"}</p>
              <Link to="/" className="profile-browse-btn">浏览电影</Link>
            </div>
          ) : (
            currentOrders.map((order) => {
              const movie = movies.find((m) => m.id === order.movieId);
              return (
                <div key={order.id} className="profile-order-card">
                  <div className="profile-order-poster">
                    {movie ? <Poster movie={movie} size="120x180" /> : <div className="profile-order-poster-fallback">🎬</div>}
                  </div>
                  <div className="profile-order-info">
                    <h3 className="profile-order-title">{order.movieTitle}</h3>
                    <div className="profile-order-meta">
                      <span><MapPin size={12} /> {order.cinemaName}</span>
                      <span><Calendar size={12} /> {new Date(order.createdAt).toLocaleDateString("zh-CN")}</span>
                      <span><Clock size={12} /> {order.showtime}</span>
                    </div>
                    <div className="profile-order-detail">
                      <span>{order.type === "standard" ? "标准厅" : order.type === "imax" ? "IMAX厅" : "VIP厅"} · {order.qty}张</span>
                      <span className={`profile-order-status status-${order.status}`}>
                        {order.status === "cart" ? "待支付" : order.status === "purchased" ? "已购票" : "已退款"}
                      </span>
                    </div>
                    <div className="profile-order-footer">
                      <span className="profile-order-price">{order.price}</span>
                      <div className="profile-order-actions">
                        {order.status === "cart" && (
                          <>
                            <button className="profile-order-btn buy" onClick={() => updateOrderStatus(order.id, "purchased")}>
                              <CreditCard size={14} /> 支付
                            </button>
                            <button className="profile-order-btn delete" onClick={() => removeOrder(order.id)}>
                              <Trash2 size={14} /> 删除
                            </button>
                          </>
                        )}
                        {order.status === "purchased" && (
                          <button className="profile-order-btn refund" onClick={() => updateOrderStatus(order.id, "refunded")}>
                            <RotateCcw size={14} /> 申请退款
                          </button>
                        )}
                        {order.status === "refunded" && (
                          <button className="profile-order-btn delete" onClick={() => removeOrder(order.id)}>
                            <Trash2 size={14} /> 删除记录
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
