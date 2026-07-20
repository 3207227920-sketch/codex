import { useState, useMemo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, MapPin, Clock, Check, X } from "lucide-react";

const ROWS = 8;
const COLS = 12;
const SEAT_GAP = 4;

function generateSeats() {
  const seats = [];
  for (let r = 1; r <= ROWS; r++) {
    for (let c = 1; c <= COLS; c++) {
      const id = r * 100 + c;
      const random = Math.random();
      let status = "available";
      if (random < 0.25) status = "sold";
      else if (random < 0.3) status = "unavailable";
      else if (random < 0.35 && r < 4) status = "best";
      seats.push({ id, row: r, col: c, status, price: r <= 3 ? 59.9 : 39.9 });
    }
  }
  return seats;
}

export default function SeatSelection() {
  const [searchParams] = useSearchParams();
  const [allSeats] = useState(() => generateSeats());
  const [selected, setSelected] = useState([]);
  const [quickCount, setQuickCount] = useState(0);
  const movieTitle = searchParams.get("movie") || "影片";
  const cinemaName = searchParams.get("cinema") || "影院";
  const showtime = searchParams.get("time") || "19:00";

  const toggleSeat = (seat) => {
    if (seat.status === "sold" || seat.status === "unavailable") return;
    setSelected((prev) => {
      const idx = prev.findIndex((s) => s.id === seat.id);
      if (idx >= 0) return prev.filter((s) => s.id !== seat.id);
      return [...prev, seat];
    });
  };

  const totalPrice = useMemo(() => selected.reduce((sum, s) => sum + s.price, 0), [selected]);

  const quickSelect = (count) => {
    setQuickCount(count);
    setSelected([]);
    const available = allSeats.filter((s) => s.status === "available" || s.status === "best");
    const chosen = available.slice(0, count);
    setSelected(chosen);
  };

  return (
    <div style={{marginTop:"var(--header-height)",background:"var(--color-bg)",paddingBottom:80}}>
      <div className="ss-header">
        <Link to="/" className="ss-back"><ChevronLeft size={20} /></Link>
        <div className="ss-info">
          <h2 className="ss-title">{movieTitle}</h2>
          <p><MapPin size={12} /> {cinemaName} &middot; <Clock size={12} /> {showtime}</p>
        </div>
      </div>

      <div className="ss-screen">幕布 SCREEN</div>

      <div className="ss-legend">
        <span><span className="ss-legend-dot available" />可选</span>
        <span><span className="ss-legend-dot sold" />已售</span>
        <span><span className="ss-legend-dot best" />挺佳观影</span>
        <span><span className="ss-legend-dot selected" />已选</span>
      </div>

      <div className="ss-quick">
        {[1,2,3,4,5].map(n => (
          <button key={n} className={"ss-quick-btn " + (quickCount === n ? "active" : "")} onClick={() => quickSelect(n)}>{n}人</button>
        ))}
      </div>

      <div className="ss-grid">
        {Array.from({length: ROWS}, (_, ri) => ri + 1).map(row => (
          <div key={row} className="ss-row">
            <span className="ss-row-label">{row}</span>
            <div className="ss-seats">
              {allSeats.filter(s => s.row === row).map(seat => {
                const isSelected = selected.some(s => s.id === seat.id);
                let cls = "ss-seat " + seat.status;
                if (isSelected) cls += " selected";
                return (
                  <button key={seat.id} className={cls} onClick={() => toggleSeat(seat)} disabled={seat.status === "sold" || seat.status === "unavailable"}>
                    {isSelected ? <Check size={12} /> : ""}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="ss-tip">
        <X size={12} /> 在线购票支持开场前24小时免费退票
      </div>

      <div className="ss-sticky">
        <div className="ss-sticky-left">
          {selected.length > 0 ? (
            <>已选 <strong>{selected.length}</strong> 座 · 合计<strong className="ss-price">¥{totalPrice.toFixed(1)}</strong></>
          ) : (
            "请先选座"
          )}
        </div>
        <button className={"ss-sticky-btn " + (selected.length > 0 ? "ready" : "")}>
          {selected.length > 0 ? "确认选座" : "请先选座"}
        </button>
      </div>
    </div>
  );
}
