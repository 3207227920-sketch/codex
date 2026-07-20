import { Link, useLocation } from "react-router-dom";
import { Search, Clapperboard, User, LogOut, Shield, Package, ChevronDown } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import { useCity, CITIES } from "../context/CityContext.jsx";
import { useState, useRef, useEffect } from "react";

export default function Header() {
  const location = useLocation();
  const { user, logout, isAdmin } = useAuth();
  const { city, setCity, CITIES } = useCity();
  const [cityOpen, setCityOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const cityRef = useRef(null);
  const isActive = (path) => (location.pathname === path ? "active" : "");

  useEffect(() => {
    const handler = (e) => { if (cityRef.current && !cityRef.current.contains(e.target)) setCityOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="header-logo">
          <span className="header-logo-icon"><Clapperboard size={18} /></span>
          影讯指南
        </Link>
        <nav className="header-nav">
          <Link to="/" className={isActive("/")}>首页</Link>
          <Link to="/cinemas" className={isActive("/cinemas")}>附近影院</Link>

          {/* City Selector */}
          <div className="city-selector" ref={cityRef}>
            <button className="city-selector-btn" onClick={() => setCityOpen(!cityOpen)}>
              <span>{city.name}</span>
              <ChevronDown size={14} className={`city-chevron ${cityOpen ? "open" : ""}`} />
            </button>
            {cityOpen && (
              <div className="city-dropdown">
                {CITIES.map((c) => (
                  <button
                    key={c.key}
                    className={`city-option ${c.key === city.key ? "active" : ""}`}
                    onClick={() => { setCity(c); setCityOpen(false); }}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {user ? (
            <>
              <Link to="/profile" className={isActive("/profile")} title="我的订单">
                <Package size={16} />
              </Link>
              {isAdmin && (
                <Link to="/admin" className={isActive("/admin")} title="管理后台">
                  <Shield size={16} />
                </Link>
              )}
              <span style={{ fontSize: 13, color: "var(--color-text-secondary)", display: "flex", alignItems: "center", gap: 4 }}>
                <User size={14} /> {user.name}
              </span>
              <button onClick={logout} className="header-logout-btn" title="退出登录">
                <LogOut size={14} />
              </button>
            </>
          ) : (
            <Link to="/login" className="header-login-btn">登录</Link>
          )}
        </nav>
        <div className={`header-search ${searchFocused ? "focused" : ""}`}>
          <Search size={16} color={searchFocused ? "var(--color-primary)" : "#999"} />
          <input type="text" placeholder={`在${city.name}搜电影、影院...`} onFocus={() => setSearchFocused(true)} onBlur={() => setSearchFocused(false)} />
        </div>
      </div>
    </header>
  );
}
