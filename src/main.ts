// Archivo principal del proyecto. Aqui se simula una compra real usando
// las funciones que ya estan definidas en calculos.ts
// La idea es separar responsabilidades: calculos.ts solo calcula,
// main.ts solo se encarga de usar esas funciones y mostrar resultados.

import { calcularSubtotal, calcularIVA, calcularTotal, TASA_IVA_GUATEMALA } from "./calculos";

/**
 * Simula el procesamiento de una compra completa: recibe los montos de
 * los productos y una tasa de IVA, y muestra en consola el desglose
 * de subtotal, IVA y total.
 *
 * @param montosProductos - Lista de precios de los productos comprados.
 * @param tasaIva - Tasa de IVA a aplicar (en decimal).
 */
function procesarCompra(montosProductos: number[], tasaIva: number): void {
  const subtotal = calcularSubtotal(montosProductos);
  const iva = calcularIVA(subtotal, tasaIva);
  const total = calcularTotal(subtotal, iva);

  console.log("Productos:", montosProductos);
  console.log("Subtotal: Q" + subtotal);
  console.log("IVA (" + (tasaIva * 100) + "%): Q" + iva);
  console.log("Total a pagar: Q" + total);
  console.log("-----------------------------------");
}

// --- Datos de ejemplo para probar las funciones ---
// Se simulan 3 compras distintas para verificar que los calculos sean
// coherentes en diferentes escenarios.

// Compra 1: una compra normal con varios productos
const compra1 = [120, 45.5, 300, 89.99];

// Compra 2: una sola compra de un solo producto
const compra2 = [500];

// Compra 3: carrito vacio, para probar el caso limite
const compra3: number[] = [];

procesarCompra(compra1, TASA_IVA_GUATEMALA);
procesarCompra(compra2, TASA_IVA_GUATEMALA);
procesarCompra(compra3, TASA_IVA_GUATEMALA);

// Tambien se prueba con una tasa de IVA distinta, por si la aplicacion
// se llegara a usar en otro pais con un porcentaje diferente
const compra4 = [1000, 250];
procesarCompra(compra4, 0.15);
