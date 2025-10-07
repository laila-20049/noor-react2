import React from "react";
import { Routes, Route } from "react-router-dom";

import Footer from "./components/Footer";
import Accueil from "./pages/Accueil";
import Packs from "./pages/Packs";
import Panier from "./pages/Panier";
import APropos from "./pages/APropos";
import NavbarPremium from "./components/Navbar";

function App() {
  return (
    <>
      <NavbarPremium />
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/packs" element={<Packs />} />
        <Route path="/panier" element={<Panier />} />
        <Route path="/apropos" element={<APropos />} />
        {/* Route Contact supprimée comme demandé */}
      </Routes>
      <Footer />
    </>
  );
}


export default App;