import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import LandingPage from "./pages/LandingPage";
import AboutPage from "./pages/AboutPage";
import Footer from "./components/layout/Footer";
import ScrollToTop from "./components/common/ScrollToTop";
import BackToTop from "./components/ui/BackToTop";

/* ─── EXTERNAL ASSETS ────────────────────────────────────────────── */
import "./kala-pos.css";

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="noise-overlay relative selection:bg-primary/30">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </main>
        <Footer />
        <BackToTop />
      </div>
    </Router>
  );
}
