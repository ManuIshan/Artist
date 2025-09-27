import React from "react";
import { Routes, Route } from "react-router-dom";

// Fonts
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/inter-tight/400.css";
import "@fontsource/inter-tight/600.css";
import "@fontsource/inter-tight/700.css";

// Components
import Navbarr from "./Components/Navbar";
import Featured from "./Components/Featured";
import Footer from "./Components/Footer";

// Pages
import PostPage from "./Components/Postpage";
import Harrison from "./Components/writers/Harrison";
import Margot from "./Components/writers/Margot";
import Victor from "./Components/writers/Victor";
import ArtPage from "./Components/Featured/Explore/ArtPage";
import DesignPage from "./Components/Featured/Explore/DesignPage";
import CulturePage from "./Components/Featured/Explore/CulturePage";
import LifestylePage from "./Components/Featured/Explore/LifestylePage";
import Storytelling from "./Components/Pages/Storytelling";
import GlobalMusic from "./Components/Pages/GlobalMusic";
import Aesthetics from "./Components/Pages/Aesthetics";
import Soundmain from "./Components/Pages/Soundmain";
import Harrison1 from "./Components/Pages/Harrison1";
import Harrison2 from "./Components/Pages/Harrison2";
import Slow from "./Components/Pages/Slow";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Subs from "./Components/subs/Subs";

function App() {
  return (
    <>
      <Navbarr />
      <div
        style={{ backgroundColor: "rgba(213, 217, 208, 1)" }}
        className="main-content"
      >
        <Routes>
          <Route path="/" element={<Featured />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/subs" element={<Subs />} />
          <Route path="/post/:id" element={<PostPage />} />
          <Route path="/harrison" element={<Harrison />} />
          <Route path="/margot" element={<Margot />} />
          <Route path="/victor" element={<Victor />} />
          <Route path="/artpage" element={<ArtPage />} />
          <Route path="/design" element={<DesignPage />} />
          <Route path="/culture" element={<CulturePage />} />
          <Route path="/lifestyle" element={<LifestylePage />} />
          <Route path="/storytelling" element={< Storytelling />} />
          <Route path="/globalmusic" element={<GlobalMusic />} />
          <Route path="/aesthetics" element={<Aesthetics />} />
          <Route path="/sound" element={<Soundmain />} />
          <Route path="/harrison1" element={<Harrison1 />} />
          <Route path="/harrison2" element={<Harrison2 />} />
          <Route path="/slow" element={<Slow />} />










        </Routes>
        <Footer />
      </div>
    </>
  );
}

export default App;
