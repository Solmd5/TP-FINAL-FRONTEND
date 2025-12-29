import React from "react";

import "../styles/Guias.css";

import { Link } from "react-router-dom";

export default function Card({ imagen, titulo, descripcion, link }) {
  return (
    <article className="card">
      <img src={imagen} alt={titulo} />
      <h3>{titulo}</h3>
      <p>{descripcion}</p>
      <Link to={link}>Saber más</Link>
    </article>
  );
}
