import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Guias from "./pages/Guias";
import Destino from "./pages/Destino";
import Contacto from "./pages/Contacto";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />

        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/guias" element={<Guias />} />
            <Route path="/destino" element={<Destino />} />
            <Route path="/contacto" element={<Contacto />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
