import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

const DEFAULT_ADMIN = { username: "admin", password: "admin123", role: "admin", name: "管理员" };
const DEFAULT_USER = { username: "user", password: "user123", role: "user", name: "普通用户" };

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [allUsers, setAllUsers] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("auth_user");
    if (saved) {
      try { setUser(JSON.parse(saved)); } catch {}
    }
    const savedUsers = localStorage.getItem("all_users");
    if (savedUsers) {
      try { setAllUsers(JSON.parse(savedUsers)); } catch {}
    } else {
      const initial = [DEFAULT_ADMIN, DEFAULT_USER];
      localStorage.setItem("all_users", JSON.stringify(initial));
      setAllUsers(initial);
    }
  }, []);

  const login = (username, password) => {
    const users = allUsers.length > 0 ? allUsers : [DEFAULT_ADMIN, DEFAULT_USER];
    const found = users.find((u) => u.username === username && u.password === password);
    if (found) {
      const session = { ...found, password: undefined };
      setUser(session);
      localStorage.setItem("auth_user", JSON.stringify(session));
      return { ok: true, user: session };
    }
    return { ok: false, error: "用户名或密码错误" };
  };

  const register = (username, password, name) => {
    const users = allUsers.length > 0 ? allUsers : [DEFAULT_ADMIN, DEFAULT_USER];
    if (users.find((u) => u.username === username)) {
      return { ok: false, error: "用户名已被注册" };
    }
    const newUser = { username, password, role: "user", name: name || username };
    const updated = [...users, newUser];
    setAllUsers(updated);
    localStorage.setItem("all_users", JSON.stringify(updated));
    return { ok: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("auth_user");
  };

  const isAdmin = user?.role === "admin";

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAdmin, allUsers }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
