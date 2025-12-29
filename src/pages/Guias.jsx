import React from "react";

import "../styles/Guias.css";

import Card from "../components/Card";

export default function Guias() {
  return (
    <>
      <h2>Guías</h2>

      <div className="cards">
        <Card
          imagen="/assets/cards/atenas.webp"
          titulo="Atenas, Grecia"
          descripcion="La capital de Grecia es una ciudad que combina historia antigua con una vibrante vida moderna."
          link="/destino?lugar=atenas"
        />

        <Card
          imagen="/assets/cards/ensalada.jpg"
          titulo="Comida típica de Grecia"
          descripcion="La gastronomía griega es conocida por su frescura y sabor."
          link="/destino?lugar=comida"
        />
      </div>
    </>
  );
}
