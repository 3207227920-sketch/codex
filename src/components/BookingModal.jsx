import { useState } from "react";
import { X, Clock, MapPin, CreditCard, ShoppingCart } from "lucide-react";
import cinemas from "../data/cinemas.json";

const SHOWTIMES = ["10:30", "13:00", "14:30", "16:00", "18:30", "19:00", "20:30", "21:45", "22:30"];
const PRICES = { standard: "¥39.9", imax: "¥59.9", vip: "¥89.9" };

export default function BookingModal({ movie, onClose, onAddToCart }) {
  const [step, setStep] = useState("cinema");
  const [selectedCinema, setSelectedCinema] = useState(null);
  const [selectedShowtime, setSelectedShowtime] = useState(null);
  const [selectedType, setSelectedType] = useState("standard");
  const [qty, setQty] = useState(1);

  const price = PRICES[selectedType];
  const totalPrice = parseFloat(price.replace("¥", "")) * qty;

  const handleConfirm = () => {
    onAddToCart({
      movieId: movie.id,
      movieTitle: movie.title,
      cinemaName: selectedCinema.name,
      showtime: selectedShowtime,
      type: selectedType,
      qty,
      price: `¥${totalPrice.toFixed(1)}`,
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content booking-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}><X size={20} /></button>
        <h2 className="booking-title">🎬 {movie.title} - 在线选座</h2>

        {/* Progress */}
        <div className="booking-steps">
          {["cinema", "time", "confirm"].map((s, i) => (
            <div key={s} className={`booking-step ${step === s ? "active" : ""}`}>
              <div className="booking-step-num">{i + 1}</div>
              <span>{s === "cinema" ? "选择影院" : s === "time" ? "选择场次" : "确认订单"}</span>
            </div>
          ))}
        </div>

        {/* Step 1: Cinema */}
        {step === "cinema" && (
          <div className="booking-cinemas">
            <h3><MapPin size={16} /> 选择影院</h3>
            <div className="booking-cinema-list">
              {cinemas.map((c) => (
                <div
                  key={c.id}
                  className={`booking-cinema-item ${selectedCinema?.id === c.id ? "selected" : ""}`}
                  onClick={() => { setSelectedCinema(c); setStep("time"); }}
                >
                  <div className="booking-cinema-name">{c.name}</div>
                  <div className="booking-cinema-addr">{c.address}</div>
                  <div className="booking-cinema-price">{c.todayPrice}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Showtime */}
        {step === "time" && (
          <div className="booking-showtimes">
            <h3><Clock size={16} /> 选择场次 - {selectedCinema?.name}</h3>
            <div className="booking-showtime-types">
              {Object.entries(PRICES).map(([key, val]) => (
                <button key={key} className={`booking-type-btn ${selectedType === key ? "active" : ""}`} onClick={() => setSelectedType(key)}>
                  {key === "standard" ? "标准厅" : key === "imax" ? "IMAX厅" : "VIP厅"} {val}
                </button>
              ))}
            </div>
            <div className="booking-time-grid">
              {SHOWTIMES.map((t) => (
                <button key={t} className={`booking-time-btn ${selectedShowtime === t ? "active" : ""}`} onClick={() => setSelectedShowtime(t)}>
                  {t}
                </button>
              ))}
            </div>
            <div className="booking-qty">
              <span>数量：</span>
              <button onClick={() => setQty(Math.max(1, qty - 1))}>-</button>
              <span className="booking-qty-num">{qty}</span>
              <button onClick={() => setQty(Math.min(10, qty + 1))}>+</button>
            </div>
            {selectedShowtime && (
              <button className="booking-next-btn" onClick={() => setStep("confirm")}>确认场次</button>
            )}
          </div>
        )}

        {/* Step 3: Confirm */}
        {step === "confirm" && (
          <div className="booking-confirm">
            <h3><CreditCard size={16} /> 确认订单</h3>
            <div className="booking-confirm-detail">
              <div className="booking-confirm-row"><span>影片</span><span>{movie.title}</span></div>
              <div className="booking-confirm-row"><span>影院</span><span>{selectedCinema?.name}</span></div>
              <div className="booking-confirm-row"><span>场次</span><span>{selectedShowtime}</span></div>
              <div className="booking-confirm-row"><span>类型</span><span>{selectedType === "standard" ? "标准厅" : selectedType === "imax" ? "IMAX厅" : "VIP厅"}</span></div>
              <div className="booking-confirm-row"><span>数量</span><span>{qty}张</span></div>
              <div className="booking-confirm-row total"><span>总计</span><span className="booking-total-price">¥{totalPrice.toFixed(1)}</span></div>
            </div>
            <div className="booking-actions">
              <button className="booking-cart-btn" onClick={handleConfirm}>
                <ShoppingCart size={16} /> 加入购物车
              </button>
              <button className="booking-buy-btn" onClick={() => { handleConfirm(); /* could mark as purchased */ }}>
                <CreditCard size={16} /> 立即购买
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
