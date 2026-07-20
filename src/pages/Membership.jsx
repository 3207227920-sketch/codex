import { useState } from "react";
import { Gift, Star, MapPin, ChevronRight, Check, Shield } from "lucide-react";
import { useCity } from "../context/CityContext.jsx";
import useCinemas from "../hooks/useCinemas.jsx";

export default function Membership() {
  const { city } = useCity();
  const { getCinemas } = useCinemas();
  const cinemas = getCinemas(city.key);

  return (
    <div style={{marginTop:"var(--header-height)"}}>
      <div className="mc-banner">
        <div className="container">
          <div className="mc-card-visual">
            <div className="mc-card-bg" />
            <div className="mc-card-content">
              <div className="mc-card-header">
                <span className="mc-card-brand">影讯指南</span>
                <span className="mc-card-type">影城会员卡</span>
              </div>
              <div className="mc-card-number">★ ★ ★ ★ ★</div>
              <div className="mc-card-info">
                <span>有效期 12个月</span>
                <span>售价 ¥88</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="mc-section">
          <h3 className="mc-section-title"><Gift size={18} /> 会员权益</h3>
          <div className="mc-benefits">
            <div className="mc-benefit">
              <div className="mc-benefit-icon"><Star size={20} /></div>
              <div className="mc-benefit-info">
                <h4>购票优惠</h4>
                <p>有效期内享会员价，每场最多购买 4 张</p>
              </div>
            </div>
            <div className="mc-benefit">
              <div className="mc-benefit-icon"><Shield size={20} /></div>
              <div className="mc-benefit-info">
                <h4>订单优惠</h4>
                <p>每月 2 次免费退票机会</p>
              </div>
            </div>
            <div className="mc-benefit">
              <div className="mc-benefit-icon"><Gift size={20} /></div>
              <div className="mc-benefit-info">
                <h4>生日禮遇</h4>
                <p>生日当月享免费观影 1 次</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mc-section">
          <h3 className="mc-section-title"><MapPin size={18} /> 适用影院 ({city.name})</h3>
          <div className="mc-cinemas">
            {cinemas.slice(0, 4).map((c) => (
              <div key={c.id} className="mc-cinema-item">
                <div>
                  <div className="mc-cinema-name">{c.name}</div>
                  <div className="mc-cinema-addr">{c.address}</div>
                </div>
                <ChevronRight size={16} />
              </div>
            ))}
          </div>
        </div>

        <div className="mc-footer">
          <label className="mc-agree">
            <input type="checkbox" defaultChecked />
            已阅读并同意《会员协议》
          </label>
          <button className="mc-buy-btn">¥88 立即开卡</button>
        </div>
      </div>
    </div>
  );
}
