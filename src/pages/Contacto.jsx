import React from "react";

import "../styles/Contacto.css";
import { useState } from "react";

export default function Contacto() {
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    telefono: "",
    edad: "",
    mensaje: "",
    contacto: "email",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Formulario enviado correctamente");
  };

  return (
    <form onSubmit={handleSubmit} className="contacto">
      <h2>Dejanos tu opinión</h2>

      <label htmlFor="nombre"> Nombre </label>
      <input 
      name="nombre"
      type="text" 
      placeholder="Nombre" 
      required 
      value={form.nombre} 
      onChange={(e) => {setForm({...form, nombre: e.target.value})}}
      />
      <label htmlFor="email"> Email </label>
      <input
        name="email"
        type="email"
        placeholder="Email"
        required 
        value={form.email}
        onChange={(e) => {setForm({...form, email: e.target.value})}}
      />
      <label htmlFor="telefono"> Teléfono </label>
      <input
        name="telefono"
        type="tel"
        placeholder="Teléfono"
         required 
        value={form.telefono} 
        onChange={(e) => {setForm({...form, telefono: e.target.value})}}
      />
      <legend> Preferencia de contacto </legend>
      <label>
        <input
          type="radio"
          name="contacto"
          value="email"
          checked={form.contacto === "email"}
          onChange={(e) => {setForm({...form, contacto: e.target.value})}}
        />
        Email
      </label>
      <label>
        <input
          type="radio"
          name="contacto"
          value="telefono"
          checked={form.contacto === "telefono"}
          onChange={(e) => {setForm({...form, contacto: e.target.value})}}
        />
        Teléfono
      </label>
      <label htmlFor="edad"> Edad </label>
      <input
        name="edad"
        type="number"
        placeholder="Edad"
         required 
        value={form.edad} 
        onChange={(e) => {setForm({...form, edad: e.target.value})}}
      />
      <label htmlFor="mensaje"> Mensaje </label>
      <textarea
        name="mensaje"
        placeholder="Mensaje"
        required 
        value={form.mensaje} 
        onChange={(e) => {setForm({...form, mensaje: e.target.value})}}
      />
      <div className="botones">
      <button type="submit"><img className="contacto" src="/assets/iconos/check.png" alt="Enviar" /></button>
      <button type="reset" onClick={() => setForm({
        nombre: "",
        email: "",
        telefono: "",
        edad: "",
        mensaje: "",
        contacto: "email",
      })}> <img className="contacto" src="/assets/iconos/cancel.png" alt="Cancelar" /></button>
      </div>
    </form>
  
  );
}
