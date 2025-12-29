import React from "react";


import { Link } from "react-router-dom";
export default function Navbar(){
  return (
    <nav className="nav">
      <img className="logo" src="/assets/logo/logo.png" alt="Logo" />
      <h1>Viajando</h1>
      <ul>
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/guias">Guías</Link></li>
        <li><Link to="/destino">Destino</Link></li>
        <li><Link to="/contacto">Contacto</Link></li>
      </ul>
    </nav>
  )
}