import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Star, Shield, Navigation, Crosshair } from "lucide-react";
import { useCity } from "../context/CityContext.jsx";
import useCinemas from "../hooks/useCinemas.jsx";
import MapView from "../components/MapView.jsx";

const FILTERS = [
  { label: "全部", key: "all" },
  { label: "IMAX厅", key: "IMAX" },
  { label: "杜比全景声", key: "杜比" },
  { label: "4DX", key: "4DX" },
  { label: "中国巨幕", key: "中国巨幕" },
  { label: "VIP厅", key: "VIP" },
];

export default function Cinemas() {
  const [userLocation, setUserLocation] = useState(null);
  const [locating, setLocating] = useState(false);
  const handleLocate = () => {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => { setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }); setLocating(false); },
      () => { setLocating(false); },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };
  const getDistance = (lat1, lng1, lat2, lng2) => {
    const R = 6371; const dLat = (lat2-lat1)*Math.PI/180; const dLng = (lng2-lng1)*Math.PI/180;
    const a = Math.sin(dLat/2)*Math.sin(dLat/2) + Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLng/2)*Math.sin(dLng/2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  };
  const { city } = useCity();
  const { getCinemas } = useCinemas();
  const cinemas = getCinemas(city.key);
  const [activeFilter, setActiveFilter] = useState("all");

  const sorted = useMemo(() => {
    if (!userLocation) return [...cinemas];
    return [...cinemas].sort((a, b) => {
      const da = getDistance(userLocation.lat, userLocation.lng, a.lat, a.lng);
      const db = getDistance(userLocation.lat, userLocation.lng, b.lat, b.lng);
      return da - db;
    });
  }, [cinemas, userLocation]);
  const filtered = useMemo(() => {
    if (activeFilter === "all") return sorted;
    return sorted.filter(c => c.features.some(f => f.includes(activeFilter)));
  }, [activeFilter, sorted]);

  return (
    <div style={{marginTop:"var(--header-height)"}}>
      <section className="cinema-map-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <MapPin size={20} style={{color:"var(--color-primary)",verticalAlign:"middle",marginRight:8}} />
              {city.name}<span>影院</span>地图
            </h2>
            <div style={{fontSize:13,color:"var(--text-light,#999)",display:"flex",alignItems:"center",gap:4}}>
              <Shield size={14} /> {filtered.length}家影院 · 实时地图
            </div>
          </div>
                  <div className="geo-bar">
          <div className="geo-icon">{userLocation ? <Navigation size={18} /> : <Crosshair size={18} />}</div>
          <div className="geo-info">
            <div className="geo-title">{userLocation ? "已获取您的位置" : "定位附近影院"}</div>
            <div className="geo-desc">{userLocation ? "已按距离排序" : "点击获取您的当前位置，推荐最近的影院"}</div>
          </div>
          <button className="geo-btn" onClick={handleLocate} disabled={locating}>
            {locating ? "定位中..." : userLocation ? "重新定位" : "定位我"}
          </button>
        </div>
        <div className="cinema-map-wrapper">
            <MapView cinemas={filtered} height="420px" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">附近<span>影院</span></h2>
            <div style={{fontSize:14,color:"var(--color-text-secondary)"}}>
              共 {filtered.length} 家影院在{city.name}营业
            </div>
          </div>

          <div className="cinema-filters">
            {FILTERS.map(f => (
              <button key={f.key} className={"cinema-filter-btn " + (activeFilter===f.key?"active":"")} onClick={()=>setActiveFilter(f.key)}>
                {f.label}
              </button>
            ))}
          </div>

          <div className="cinema-list">
            {filtered.map((cinema, index) => (
              <div key={cinema.id} className="cinema-card">
                <div className={"cinema-card-rank " + (index<3?"top"+(index+1):"normal")}>{index+1}</div>
                <div className="cinema-card-content">
                  <div className="cinema-card-header">
                    <h3 className="cinema-card-name">{cinema.name}</h3>
                    <span className="cinema-card-rating"><Star size={12} fill="var(--color-star)" /> {cinema.rating}</span>
                    <span style={{fontSize:13,color:"var(--color-text-light)"}}>{cinema.distance}</span>
                  </div>
                  <div className="cinema-card-address"><MapPin size={14} /> {cinema.address}</div>
                  <div className="cinema-card-features">{cinema.features.map(f => <span key={f} className="cinema-card-feature">{f}</span>)}</div>
                </div>
                <div className="cinema-card-right">
                  <div className="cinema-card-price">{cinema.todayPrice}<small>起</small></div>
                  <div className="cinema-card-phone"><Phone size={12} /> {cinema.phone}</div>
                  <button className="cinema-card-buy">选座购票</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
