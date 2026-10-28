import React from 'react';
import { categoriasUnidades } from '../datos/unidades';
import TarjetaCategoria from '../componentes/tarjetaCategoria'; // Importamos el componente

export default function SelectorCategoria() {
  return (
    <div className="card">
      <h1 className="titulo-App">Conversor de Unidades 3000</h1>
      <div className="grid-categorias">
        {/* Mapeamos las categorías de unidades para crear una tarjeta por cada una */}
        {Object.entries(categoriasUnidades).map(([key, cat]) => (
          <TarjetaCategoria
            key={key}
            to={`/conversor/${key}`}
            icono={cat.icono}
            nombre={cat.nombre}
            descripcion={`Convertir unidades de ${cat.nombre.toLowerCase()}`}
          />
        ))}
      </div>
    </div>
  );
}