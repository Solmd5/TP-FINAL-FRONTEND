import React from "react";

import "../styles/Destino.css";

import { useSearchParams } from "react-router-dom";

export default function Destino() {
    const [searchParams] = useSearchParams();
    const lugar = searchParams.get("lugar");  
  
    return (
      <>
      <h2>
        {lugar === "atenas"
          ? "Atenas"
          : lugar === "comida"
          ? "Gastronomía Griega"
          : "Destino"}
      </h2>

      <p>
        {lugar === "atenas"
          ? "Explora los destinos más fascinantes de Atenas con nuestras guías de viaje detalladas."
          : "Descubrí los sabores más representativos de la gastronomía griega."}
      </p>

      <div className="gallery">
        <img src="/assets/galeria/acropolis.webp" alt="Acropolis" />
        <img src="/assets/galeria/partenon.jpeg" alt="Partenon" />
        <img src="/assets/galeria/cariatides.jpeg" alt="Cariatides" />
        <img src="/assets/galeria/plaka.jpg" alt="Plaka" />
        <img src="/assets/galeria/baklava.jpg" alt="Baklava" />
        <img src="/assets/galeria/bougatsa.webp" alt="Bougatsa" />
        <img src="/assets/galeria/loukoumades.jpeg" alt="Loukoumades" />
        <img src="/assets/galeria/musaka.jpeg" alt="Musaka" />
      </div>
    </>
  );
}
