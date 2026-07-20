import { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import ChatBot from "./components/ChatBot.jsx";
import WelcomeModal from "./components/WelcomeModal.jsx";
import MusicPlayer from "./components/MusicPlayer.jsx";
import Home from "./pages/Home.jsx";
import MovieDetail from "./pages/MovieDetail.jsx";
import Cinemas from "./pages/Cinemas.jsx";
import Login from "./pages/Login.jsx";
import Admin from "./pages/Admin.jsx";
import Profile from "./pages/Profile.jsx";
import SeatSelection from "./pages/SeatSelection.jsx";
import FoodSnacks from "./pages/FoodSnacks.jsx";
import Membership from "./pages/Membership.jsx";
import PrivateRoute from "./components/PrivateRoute.jsx";

export default function App() {
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith("/admin");
  const isHome = location.pathname === "/";
  const [showWelcome, setShowWelcome] = useState(isHome);

  useEffect(() => {
    if (location.pathname === "/") {
      const dismissed = sessionStorage.getItem("wm_dismissed");
      setShowWelcome(!dismissed);
    }
  }, [location.pathname]);

  if (isAdminPage) {
    return (
      <Routes>
        <Route path="/admin" element={<PrivateRoute adminOnly><Admin /></PrivateRoute>} />
      </Routes>
    );
  }

  const handleWelcomeEnter = () => {
    sessionStorage.setItem("wm_dismissed", "true");
    setShowWelcome(false);
  };

  return (
    <>
      {showWelcome && <WelcomeModal onEnter={handleWelcomeEnter} />}
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetail />} />
          <Route path="/cinemas" element={<Cinemas />} />
          <Route path="/seats" element={<SeatSelection />} />
          <Route path="/snacks" element={<FoodSnacks />} />
          <Route path="/membership" element={<Membership />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
        </Routes>
      </main>
      <ChatBot />
      <MusicPlayer />
      <Footer />
    </>
  );
}
