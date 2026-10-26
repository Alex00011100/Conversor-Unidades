import React from 'react';
import { Routes, Route } from 'react-router-dom';
import SelectorCategoria from './pantallas/selectorCategoria';
import PantallaConversor from './pantallas/pantallaConversor';

export default function App() {
  return (
    <div className="app-container">
      <Routes>
        {/* Pantalla principal / selector */}
        <Route path="/" element={<SelectorCategoria />} />
        {/* Pantalla de conversión con parámetro dinámico en la URL */}
        <Route path="/conversor/:categoriaKey" element={<PantallaConversor />} />
      </Routes>
    </div>
  );
}