import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Clapperboard, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { login, register, user } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState("");

  if (user) {
    navigate(user.role === "admin" ? "/admin" : "/", { replace: true });
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (mode === "login") {
      const result = login(username, password);
      if (result.ok) {
        navigate(result.user.role === "admin" ? "/admin" : "/", { replace: true });
      } else {
        setError(result.error);
      }
    } else {
      if (!name.trim()) { setError("请输入昵称"); return; }
      const result = register(username, password, name);
      if (result.ok) {
        setMode("login");
        setError("注册成功，请登录");
      } else {
        setError(result.error);
      }
    }
  };

  return (
    <div className="login-page">
      <div className="login-page-bg" />
      <div className="login-card">
        <div className="login-logo">
          <div className="login-logo-icon"><Clapperboard size={28} /></div>
          <h1>影讯指南</h1>
        </div>

        <div className="login-tabs">
          <button
            className={`login-tab ${mode === "login" ? "active" : ""}`}
            onClick={() => { setMode("login"); setError(""); }}
          >
            登录
          </button>
          <button
            className={`login-tab ${mode === "register" ? "active" : ""}`}
            onClick={() => { setMode("register"); setError(""); }}
          >
            注册
          </button>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          {error && <div className={`login-error ${error.includes("成功") ? "success" : ""}`}>{error}</div>}

          <div className="login-field">
            <label>用户名</label>
            <input
              type="text"
              placeholder="请输入用户名"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          {mode === "register" && (
            <div className="login-field">
              <label>昵称</label>
              <input
                type="text"
                placeholder="你的显示名称"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="login-field">
            <label>密码</label>
            <div className="login-pwd-wrap">
              <input
                type={showPwd ? "text" : "password"}
                placeholder="请输入密码"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button type="button" className="login-pwd-toggle" onClick={() => setShowPwd(!showPwd)}>
                {showPwd ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button type="submit" className="login-submit">
            {mode === "login" ? "登录" : "注册"}
          </button>

          {mode === "login" && (
            <div className="login-hint">
              <p>测试账号: admin / admin123 (管理员)</p>
              <p>测试账号: user / user123 (普通用户)</p>
            </div>
          )}
        </form>

        <Link to="/" className="login-back">← 返回首页</Link>
      </div>
    </div>
  );
}
