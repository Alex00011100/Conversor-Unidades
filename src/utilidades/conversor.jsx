import { categoriasUnidades } from '../datos/unidades'; // Importamos las categorías de unidades desde el archivo de datos

//  Recibe el valor a convertir, la categoría de unidades, la unidad de origen y la unidad de destino
// con aBase como factor de conversión a la unidad base de la categoría

// Valor viene como string desde el input, lo convertimos a número para hacer la operación
// categoriaKey viene de la URL, y nos permite acceder a la categoría correspondiente en categoriasUnidades
// unidadOrigen y unidadDestino vienen de los selectores en la pantalla de conversión, y nos permiten acceder a los factores de conversión correspondientes en la categoría seleccionada
export function convertirUnidad(valor, categoriaKey, unidadOrigen, unidadDestino) {
  const numValor = parseFloat(valor);
  if (isNaN(numValor)) return '';
  const categoria = categoriasUnidades[categoriaKey];
  if (!categoria) return '';
  const factorOrigen = categoria.unidades[unidadOrigen].aBase;
  const factorDestino = categoria.unidades[unidadDestino].aBase;
  // Paso el valor a la unidad base y luego a la unidad de destino
  const valorEnBase = numValor * factorOrigen;
  const resultado = valorEnBase / factorDestino;
  // Retornamos formateado para evitar decimales infinitos extraños
  return Number(resultado.toFixed(6)).toString();
}