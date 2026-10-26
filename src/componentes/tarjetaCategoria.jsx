import React from 'react';
import { Link } from 'react-router-dom';

export default function TarjetaCategoria({ to, icono, nombre, descripcion }) {
  return (
    <Link to={to} className="tarjeta-categoria" style={{ textDecoration: 'none' }}>
      <span className="icono-cat">{icono}</span>
      <div className="info-cat">
        <h2>{nombre}</h2>
        <p>{descripcion}</p>
      </div>
    </Link>
  );
}