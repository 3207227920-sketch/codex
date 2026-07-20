import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.jsx";
import { CommentProvider } from "./context/CommentContext.jsx";
import { CityProvider } from "./context/CityContext.jsx";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <CityProvider>
        <AuthProvider>
          <CommentProvider>
            <App />
          </CommentProvider>
        </AuthProvider>
      </CityProvider>
    </BrowserRouter>
  </StrictMode>
);
