import { createContext, useContext, useState, useEffect } from "react";

const CITIES = [
  { name: "长沙", key: "changsha", center: [28.1946, 112.9793] },
  { name: "北京", key: "beijing", center: [39.9042, 116.4074] },
  { name: "上海", key: "shanghai", center: [31.2304, 121.4737] },
  { name: "广州", key: "guangzhou", center: [23.1291, 113.2644] },
  { name: "深圳", key: "shenzhen", center: [22.5431, 114.0579] },
];

const CityContext = createContext();

export function CityProvider({ children }) {
  const [city, setCity] = useState(() => {
    try { return JSON.parse(localStorage.getItem("selected_city")) || CITIES[0]; }
    catch { return CITIES[0]; }
  });

  useEffect(() => {
    localStorage.setItem("selected_city", JSON.stringify(city));
  }, [city]);

  return (
    <CityContext.Provider value={{ city, setCity, CITIES }}>
      {children}
    </CityContext.Provider>
  );
}

export const useCity = () => useContext(CityContext);
export { CITIES };
