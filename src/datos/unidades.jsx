export const categoriasUnidades = {
  longitud: {
    nombre: 'Longitud',
    icono: '📏',
    unidadBase: 'm',
    unidades: {
      m: { nombre: 'Metro', simbolo: 'm', aBase: 1 },
      km: { nombre: 'Kilómetro', simbolo: 'km', aBase: 1000 },
      cm: { nombre: 'Centímetro', simbolo: 'cm', aBase: 0.01 },
      mm: { nombre: 'Milímetro', simbolo: 'mm', aBase: 0.001 },
      mi: { nombre: 'Milla', simbolo: 'mi', aBase: 1609.344 },
      yd: { nombre: 'Yarda', simbolo: 'yd', aBase: 0.9144 },
      ft: { nombre: 'Pie', simbolo: 'ft', aBase: 0.3048 },
      in: { nombre: 'Pulgada', simbolo: 'in', aBase: 0.0254 }
    }
  },
  peso: {
    nombre: 'Masa',
    icono: '⚖️',
    unidadBase: 'g',
    unidades: {
      g: { nombre: 'Gramo', simbolo: 'g', aBase: 1 },
      kg: { nombre: 'Kilogramo', simbolo: 'kg', aBase: 1000 },
      mg: { nombre: 'Miligramo', simbolo: 'mg', aBase: 0.001 },
      t: { nombre: 'Tonelada', simbolo: 't', aBase: 1000000 },
      lb: { nombre: 'Libra', simbolo: 'lb', aBase: 453.592 },
      oz: { nombre: 'Onza', simbolo: 'oz', aBase: 28.3495 }
    }
  },
  volumen: {
    nombre: 'Volumen',
    icono: '🧪',
    unidadBase: 'l',
    unidades: {
      l: { nombre: 'Litro', simbolo: 'l', aBase: 1 },
      ml: { nombre: 'Mililitro', simbolo: 'ml', aBase: 0.001 },
      m3: { nombre: 'Metro cúbico', simbolo: 'm³', aBase: 1000 },
      cm3: { nombre: 'Centímetro cúbico', simbolo: 'cm³', aBase: 0.001 },
      gal: { nombre: 'Galón (EE.UU.)', simbolo: 'gal', aBase: 3.78541 },
      oz_fl: { nombre: 'Onza líquida', simbolo: 'oz fl', aBase: 0.0295735 }
    }
  }
};