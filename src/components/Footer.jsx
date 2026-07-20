import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">🎬 影讯指南</div>
            <p className="footer-desc">为您提供最新上映电影资讯、实时票房排行、长沙附近影院查询和在线选座服务，让观影体验更便捷。</p>
          </div>
          <div>
            <div className="footer-col-title">热门电影</div>
            <ul className="footer-links">
              <li><Link to="/">正在热映</Link></li>
              <li><Link to="/">即将上映</Link></li>
              <li><Link to="/">票房排行榜</Link></li>
              <li><Link to="/">高分电影</Link></li>
            </ul>
          </div>
          <div>
            <div className="footer-col-title">影院服务</div>
            <ul className="footer-links">
              <li><Link to="/cinemas">附近影院</Link></li>
              <li><Link to="/profile">我的订单</Link></li>
              <li><Link to="/cinemas">在线选座</Link></li>
              <li><Link to="/#">会员特惠</Link></li>
            </ul>
          </div>
          <div>
            <div className="footer-col-title">关于我们</div>
            <ul className="footer-links">
              <li><Link to="/#">关于影讯</Link></li>
              <li><Link to="/#">联系我们</Link></li>
              <li><Link to="/#">用户协议</Link></li>
              <li><Link to="/#">隐私政策</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">&copy; 2026 影讯指南 版权所有 | 长沙 · 实时更新</div>
      </div>
    </footer>
  );
}
