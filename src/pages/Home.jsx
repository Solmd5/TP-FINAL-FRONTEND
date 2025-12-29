import React from "react";
import "../styles/Home.css";

export default function Home() {
  return (
    <section className="hero">
      <h2>Las mejores guías para viajar por siempre</h2>
      <p>
        “La vida no se mide por el número de veces que respiramos, sino por los
        lugares e instantes que nos quitan la respiración”.
      </p>
      <img className="home" src="/assets/img.inicio/paisaje.png" alt="Imagen de viaje" />
    </section>
  );
}
