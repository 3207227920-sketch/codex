import { useState, useEffect, useCallback } from "react";

const INITIAL_DATA = {
  changsha: [
    { "id": 1, "name": "万达影城（开福万达广场店）", "address": "长沙市开福区湘江中路589号万达广场4层", "distance": "1.2km", "rating": 9.0, "phone": "0731-85789666", "todayPrice": "¥39.9起", "features": ["IMAX", "杜比全景声", "RealD 3D", "VIP厅"], "lng": 112.9707, "lat": 28.1958 },
    { "id": 2, "name": "CGV影城（德思勤四季汇店）", "address": "长沙市雨花区湘府中路18号德思勤四季汇5层", "distance": "3.5km", "rating": 8.8, "phone": "0731-85573399", "todayPrice": "¥35.0起", "features": ["4DX", "SCREENX", "情侣厅"], "lng": 113.0103, "lat": 28.1309 },
    { "id": 3, "name": "UME国际影城（梅溪湖店）", "address": "长沙市岳麓区梅溪湖路567号梅溪湖国际新城B1", "distance": "8.2km", "rating": 8.7, "phone": "0731-88571999", "todayPrice": "¥32.9起", "features": ["IMAX", "4K激光", "DTS:X"], "lng": 112.9136, "lat": 28.1924 },
    { "id": 4, "name": "博纳国际影城（IFS国金中心店）", "address": "长沙市芙蓉区解放西路188号IFS国金中心L5", "distance": "0.5km", "rating": 8.9, "phone": "0731-89910666", "todayPrice": "¥45.0起", "features": ["杜比影院", "RealD", "头等舱厅"], "lng": 112.9793, "lat": 28.1946 },
    { "id": 5, "name": "保利国际影城（万家丽店）", "address": "长沙市芙蓉区万家丽中路99号万家丽国际MALL7层", "distance": "4.8km", "rating": 8.5, "phone": "0731-82386888", "todayPrice": "¥29.9起", "features": ["中国巨幕", "DTS:X", "4D动感"], "lng": 113.0346, "lat": 28.1866 },
    { "id": 6, "name": "中影国际影城（侯家塘店）", "address": "长沙市天心区劳动西路209号侯家塘佳程广场4层", "distance": "2.8km", "rating": 8.4, "phone": "0731-82228111", "todayPrice": "¥28.0起", "features": ["杜比全景声", "DTS:X"], "lng": 112.9860, "lat": 28.1767 },
    { "id": 7, "name": "耀莱成龙影城（洋湖店）", "address": "长沙市岳麓区坪塘大道299号洋湖湿地公园D区4层", "distance": "9.5km", "rating": 8.3, "phone": "0731-88709888", "todayPrice": "¥31.9起", "features": ["IMAX", "杜比全景声", "4D"], "lng": 112.9455, "lat": 28.1361 },
    { "id": 8, "name": "横店电影城（王府井店）", "address": "长沙市岳麓区金星中路428号王府井百货6层", "distance": "6.5km", "rating": 8.2, "phone": "0731-88611666", "todayPrice": "¥26.9起", "features": ["激光放映", "RealD"], "lng": 112.9364, "lat": 28.2154 },
    { "id": 9, "name": "潇湘国际影城（东塘店）", "address": "长沙市雨花区韶山中路375号潇湘电影集团院内", "distance": "3.0km", "rating": 8.1, "phone": "0731-85607666", "todayPrice": "¥25.0起", "features": ["杜比全景声", "激光巨幕"], "lng": 112.9988, "lat": 28.1657 },
    { "id": 10, "name": "芒果国际影城（马栏山店）", "address": "长沙市开福区三一大道455号世界之窗旁", "distance": "7.8km", "rating": 7.9, "phone": "0731-84802888", "todayPrice": "¥28.9起", "features": ["中国巨幕"], "lng": 113.0538, "lat": 28.2163 },
  ],
  beijing: [
    { "id": 101, "name": "万达影城（CBD店）", "address": "北京市朝阳区建国路87号万达广场5层", "distance": "1.2km", "rating": 9.1, "phone": "010-57836666", "todayPrice": "¥59.9起", "features": ["IMAX", "杜比全景声", "RealD"], "lng": 116.4592, "lat": 39.9095 },
    { "id": 102, "name": "CGV影城（三里屯店）", "address": "北京市朝阳区三里屯路19号太古里南区B1", "distance": "2.5km", "rating": 9.0, "phone": "010-64169199", "todayPrice": "¥69.9起", "features": ["4DX", "SCREENX"], "lng": 116.4551, "lat": 39.9335 },
    { "id": 103, "name": "UME国际影城（华星店）", "address": "北京市海淀区中关村大街19号新中关购物中心B1", "distance": "3.8km", "rating": 8.9, "phone": "010-82486899", "todayPrice": "¥49.9起", "features": ["IMAX", "4K激光"], "lng": 116.3109, "lat": 39.9816 },
    { "id": 104, "name": "博纳国际影城（朝阳门店）", "address": "北京市朝阳区朝阳门外大街99号悠唐购物中心5层", "distance": "0.8km", "rating": 8.8, "phone": "010-85615588", "todayPrice": "¥45.0起", "features": ["杜比影院", "RealD"], "lng": 116.4345, "lat": 39.9192 },
    { "id": 105, "name": "保利国际影城（天安门店）", "address": "北京市东城区前门大街5号北京坊B1", "distance": "4.1km", "rating": 8.6, "phone": "010-63186699", "todayPrice": "¥55.0起", "features": ["中国巨幕", "DTS:X"], "lng": 116.3977, "lat": 39.8961 },
    { "id": 106, "name": "首都电影院（西单店）", "address": "北京市西城区西单北大街131号大悦城10层", "distance": "3.5km", "rating": 9.2, "phone": "010-66155588", "todayPrice": "¥52.0起", "features": ["IMAX", "激光放映"], "lng": 116.3744, "lat": 39.9146 },
    { "id": 107, "name": "英皇电影城（三里屯太古里店）", "address": "北京市朝阳区三里屯路19号太古里南区B1", "distance": "2.6km", "rating": 8.7, "phone": "010-64169888", "todayPrice": "¥75.0起", "features": ["杜比影院", "VIP厅"], "lng": 116.4558, "lat": 39.9341 },
    { "id": 108, "name": "耀莱成龙国际影城（五棵松店）", "address": "北京市海淀区复兴路69号五棵松万达广场6层", "distance": "7.2km", "rating": 8.5, "phone": "010-88139999", "todayPrice": "¥38.9起", "features": ["IMAX", "4D"], "lng": 116.2796, "lat": 39.9093 },
  ],
  shanghai: [
    { "id": 201, "name": "上海影城（新华路店）", "address": "上海市长宁区新华路160号", "distance": "1.0km", "rating": 9.1, "phone": "021-62804088", "todayPrice": "¥55.0起", "features": ["杜比全景声", "激光巨幕"], "lng": 121.4217, "lat": 31.2096 },
    { "id": 202, "name": "万达影城（五角场店）", "address": "上海市杨浦区淞沪路77号万达广场5层", "distance": "2.3km", "rating": 8.9, "phone": "021-55128588", "todayPrice": "¥49.9起", "features": ["IMAX", "RealD", "VIP厅"], "lng": 121.5163, "lat": 31.2983 },
    { "id": 203, "name": "SFC上影影城（港汇恒隆广场店）", "address": "上海市徐汇区虹桥路1号港汇恒隆广场6层", "distance": "1.5km", "rating": 9.0, "phone": "021-24091234", "todayPrice": "¥59.9起", "features": ["IMAX", "杜比全景声"], "lng": 121.4376, "lat": 31.1955 },
    { "id": 204, "name": "CGV影城（大悦城店）", "address": "上海市静安区西藏北路198号大悦城B1", "distance": "0.8km", "rating": 8.8, "phone": "021-36353888", "todayPrice": "¥42.0起", "features": ["4DX", "SCREENX"], "lng": 121.4741, "lat": 31.2538 },
    { "id": 205, "name": "百丽宫影城（国金中心店）", "address": "上海市浦东新区世纪大道8号国金中心B1", "distance": "0.5km", "rating": 9.2, "phone": "021-20221788", "todayPrice": "¥79.9起", "features": ["杜比影院", "头等舱厅"], "lng": 121.5049, "lat": 31.2411 },
  ],
  guangzhou: [
    { "id": 301, "name": "万达影城（白云万达广场店）", "address": "广州市白云区云城东路501号万达广场5层", "distance": "1.5km", "rating": 8.8, "phone": "020-86338666", "todayPrice": "¥38.9起", "features": ["IMAX", "杜比全景声"], "lng": 113.2665, "lat": 23.1665 },
    { "id": 302, "name": "CGV影城（K11购物艺术中心店）", "address": "广州市天河区珠江东路6号K11购物艺术中心B1", "distance": "0.8km", "rating": 9.0, "phone": "020-88839999", "todayPrice": "¥49.9起", "features": ["4DX", "SCREENX", "VIP厅"], "lng": 113.3268, "lat": 23.1167 },
    { "id": 303, "name": "飞扬影城（正佳广场店）", "address": "广州市天河区天河路228号正佳广场7层", "distance": "0.3km", "rating": 8.7, "phone": "020-38331663", "todayPrice": "¥35.0起", "features": ["IMAX", "RealD"], "lng": 113.3273, "lat": 23.1323 },
    { "id": 304, "name": "青宫电影城（北京路店）", "address": "广州市越秀区北京路312号青年文化宫", "distance": "1.2km", "rating": 8.5, "phone": "020-83319882", "todayPrice": "¥29.9起", "features": ["杜比全景声", "激光放映"], "lng": 113.2679, "lat": 23.1241 },
  ],
  shenzhen: [
    { "id": 401, "name": "万达影城（南山万达广场店）", "address": "深圳市南山区南海大道2163号来福士广场5层", "distance": "1.0km", "rating": 8.9, "phone": "0755-86219888", "todayPrice": "¥42.9起", "features": ["IMAX", "杜比全景声"], "lng": 113.9389, "lat": 22.5177 },
    { "id": 402, "name": "CGV影城（壹方天地店）", "address": "深圳市宝安区新安街道创业二路89号壹方城L5", "distance": "2.5km", "rating": 8.8, "phone": "0755-23736888", "todayPrice": "¥38.0起", "features": ["4DX", "SCREENX"], "lng": 113.8823, "lat": 22.5526 },
    { "id": 403, "name": "百老汇电影城（万象天地店）", "address": "深圳市南山区深南大道9668号万象天地B1", "distance": "0.6km", "rating": 9.1, "phone": "0755-86518888", "todayPrice": "¥59.9起", "features": ["杜比影院", "头等舱厅"], "lng": 113.9537, "lat": 22.5376 },
    { "id": 404, "name": "中影国际影城（KK Mall店）", "address": "深圳市福田区深南大道6013号KK Mall4层", "distance": "0.4km", "rating": 8.6, "phone": "0755-23818111", "todayPrice": "¥36.0起", "features": ["中国巨幕", "DTS:X"], "lng": 114.0582, "lat": 22.5433 },
  ],
};

const STORAGE_KEY = "cinemas_data";

export default function useCinemas() {
  const getCinemas = useCallback((cityKey) => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const all = JSON.parse(saved);
        return all[cityKey] || INITIAL_DATA[cityKey] || INITIAL_DATA.changsha;
      } catch {}
    }
    return INITIAL_DATA[cityKey] || INITIAL_DATA.changsha;
  }, []);

  const saveCinemas = useCallback((cityKey, cinemas) => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const all = saved ? JSON.parse(saved) : { ...INITIAL_DATA };
    all[cityKey] = cinemas;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  }, []);

  const getAllCitiesCinemas = useCallback(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : { ...INITIAL_DATA };
  }, []);

  return { getCinemas, saveCinemas, getAllCitiesCinemas, INITIAL_DATA };
}
