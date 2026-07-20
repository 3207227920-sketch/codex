import { useState } from "react";
import { ShoppingCart, Plus, Check, Star, ChevronRight } from "lucide-react";

const combos = {
  single: [
    { name: "爆米花+可乐套餐", spec: "中爆米花×1 + 可乐×1", price: 28.9, original: 35.0, hot: false },
    { name: "大爆米花+饮料套餐", spec: "大爆米花×1 + 饮料×1", price: 32.9, original: 40.0, hot: true },
    { name: "口袋浪得套餐", spec: "口袋浪得×1 + 饮料×1", price: 35.9, original: 45.0, hot: false },
    { name: "哈根达斯套餐", spec: "哈根达斯×1 + 饮料×1", price: 38.9, original: 48.0, hot: false },
  ],
  double: [
    { name: "情侣爆米花套餐", spec: "大爆米花×2 + 饮料×2", price: 55.0, original: 70.0, hot: true },
    { name: "双人洗牙套餐", spec: "口袋浪得×2 + 饮料×2", price: 65.0, original: 82.0, hot: false },
    { name: "双人精选套餐", spec: "大爆米花×1+口袋×1+饮料×2", price: 62.0, original: 78.0, hot: false },
  ],
  family: [
    { name: "三人爆米花套餐", spec: "大爆米花×3 + 饮料×3", price: 79.0, original: 100.0, hot: true },
    { name: "家庭宝宝套餐", spec: "爆米花×2+口袋×2+饮料×4", price: 89.0, original: 115.0, hot: false },
    { name: "聚会全套餐", spec: "大爆米花×4+口袋×3+饮料×7", price: 128.0, original: 168.0, hot: false },
  ],
};

export default function FoodSnacks() {
  const [tab, setTab] = useState("single");
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart((prev) => [...prev, item]);
  };

  return (
    <div style={{marginTop:"var(--header-height)"}}>
      <div className="fs-banner">
        <div className="container">
          <h2 className="fs-banner-title">观影小吃</h2>
          <p className="fs-banner-sub">精选套餐，优惠享受观影时光</p>
        </div>
      </div>
      <div className="container">
        <div className="fs-tabs">
          {[{k:"single",l:"单人套餐"},{k:"double",l:"双人套餐"},{k:"family",l:"家庭套餐"}].map(t => (
            <button key={t.k} className={"fs-tab " + (tab === t.k ? "active" : "")} onClick={() => setTab(t.k)}>{t.l}</button>
          ))}
        </div>
        <div className="fs-grid">
          {combos[tab].map((item, i) => (
            <div key={i} className="fs-card">
              {item.hot && <span className="fs-hot">热卖</span>}
              <div className="fs-img"><span>🍿</span></div>
              <div className="fs-info">
                <h3 className="fs-name">{item.name}</h3>
                <p className="fs-spec">{item.spec}</p>
                <div className="fs-price-row">
                  <span className="fs-price">¥{item.price}</span>
                  <span className="fs-original">¥{item.original}</span>
                  <button className="fs-buy" onClick={() => addToCart(item)}><Plus size={14} /> 购买</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <div className="fs-cart-bar">
            <ShoppingCart size={16} /> 已加购 {cart.length} 件，合计 ¥{cart.reduce((s,i) => s + i.price, 0).toFixed(1)}
            <button className="fs-checkout">结算</button>
          </div>
        )}
      </div>
    </div>
  );
}
