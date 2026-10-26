import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { categoriasUnidades } from '../datos/unidades';
import { convertirUnidad } from '../utilidades/conversor';

export default function PantallaConversor() {
  // Capturamos el parámetro :categoriaKey definido en App.jsx
  const { categoriaKey } = useParams();
  const categoria = categoriasUnidades[categoriaKey];

  // Control por si escriben una categoría inválida en la URL
  if (!categoria) {
    return (
      <div className="card" style={{ textAlign: 'center' }}>
        <h2>Categoría no encontrada</h2>
        <Link to="/" className="btn-volver" style={{ display: 'inline-block', marginTop: '1rem' }}>
          ← Volver al inicio
        </Link>
      </div>
    );
  }

  const llavesUnidades = Object.keys(categoria.unidades);

  const [valor, setValor] = useState('1');
  const [unidadOrigen, setUnidadOrigen] = useState(llavesUnidades[0]);
  const [unidadDestino, setUnidadDestino] = useState(llavesUnidades[1] || llavesUnidades[0]);

  const resultado = convertirUnidad(valor, categoriaKey, unidadOrigen, unidadDestino);

  const handleIntercambiar = () => {
    setUnidadOrigen(unidadDestino);
    setUnidadDestino(unidadOrigen);
  };

  return (
    <div className="card">
      <div className="header-conversor">
        <Link to="/" className="btn-volver">
          ← Volver
        </Link>
        <h2 className="titulo-conversor">
          {categoria.icono} {categoria.nombre}
        </h2>
        <div style={{ width: '48px' }}></div>
      </div>

      {/* Input de Origen */}
      <div className="form-group">
        <label>De:</label>
        <div className="input-row">
          <input
            type="number"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            className="input-field"
            placeholder="Ingrese valor"
          />
          <select
            value={unidadOrigen}
            onChange={(e) => setUnidadOrigen(e.target.value)}
            className="select-field"
          >
            {Object.entries(categoria.unidades).map(([key, u]) => (
              <option key={key} value={key}>
                {u.simbolo} ({u.nombre})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Botón de Intercambiar */}
      <div className="contenedor-intercambiar">
        <button
          onClick={handleIntercambiar}
          className="btn-intercambiar"
          title="Intercambiar unidades"
        >
          🔄
        </button>
      </div>

      {/* Input / Resultado de Destino */}
      <div className="form-group">
        <label>A:</label>
        <div className="input-row">
          <div className="resultado-box">
            {resultado !== '' ? resultado : '0'}
          </div>
          <select
            value={unidadDestino}
            onChange={(e) => setUnidadDestino(e.target.value)}
            className="select-field"
          >
            {Object.entries(categoria.unidades).map(([key, u]) => (
              <option key={key} value={key}>
                {u.simbolo} ({u.nombre})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Tabla de Equivalencias Rápidas */}
      <div className="seccion-equivalencias">
        <h3>Otras equivalencias:</h3>
        <div className="grid-equivalencias">
          {Object.entries(categoria.unidades).map(([key, u]) => {
            const valEquiv = convertirUnidad(valor, categoriaKey, unidadOrigen, key);
            return (
              <div key={key} className="item-equivalencia">
                <span className="item-simbolo">{u.simbolo}:</span>
                <span className="item-valor">{valEquiv}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}