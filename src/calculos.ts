// Este archivo contiene la logica de negocio para los calculos de una venta.
// Aqui solo se hacen calculos, no se imprime nada en consola ni se maneja
// la interaccion con el usuario, eso se deja para main.ts

/**
 * Calcula el subtotal de una compra sumando los montos de cada producto.
 *
 * @param montos - Arreglo con los precios o montos de cada producto que el
 * cliente esta comprando. Por ejemplo: [120, 45.50, 300]
 * @returns La suma total de todos los montos, redondeada a 2 decimales.
 *
 * Nota: si el arreglo viene vacio, la funcion regresa 0, ya que no hay
 * nada que sumar.
 */
export function calcularSubtotal(montos: number[]): number {
  const suma = montos.reduce((acumulado, montoActual) => acumulado + montoActual, 0);
  return redondear(suma);
}

/**
 * Calcula el valor del IVA a partir de un subtotal y una tasa de impuesto.
 *
 * @param subtotal - Monto base sobre el cual se calculara el impuesto.
 * @param tasaIva - Porcentaje de IVA que se debe aplicar, expresado como
 * decimal. Por ejemplo, para un 12% se debe enviar 0.12
 * @returns El monto del IVA correspondiente al subtotal recibido.
 *
 * Si el subtotal es negativo o la tasa es negativa, se lanza un error,
 * porque no tiene sentido calcular un IVA con valores negativos.
 */
export function calcularIVA(subtotal: number, tasaIva: number): number {
  if (subtotal < 0) {
    throw new Error("El subtotal no puede ser negativo");
  }
  if (tasaIva < 0) {
    throw new Error("La tasa de IVA no puede ser negativa");
  }

  const iva = subtotal * tasaIva;
  return redondear(iva);
}

/**
 * Calcula el total final de una compra sumando el subtotal mas el IVA.
 *
 * @param subtotal - Monto base de la compra, sin impuestos.
 * @param iva - Monto del impuesto ya calculado previamente.
 * @returns El total que el cliente debe pagar (subtotal + iva).
 */
export function calcularTotal(subtotal: number, iva: number): number {
  return redondear(subtotal + iva);
}

/**
 * Funcion auxiliar para redondear un numero a 2 decimales.
 * Se usa internamente en este modulo para evitar el clasico problema de
 * decimales largos que da JavaScript al sumar o multiplicar (ej. 0.1 + 0.2).
 *
 * @param valor - Numero que se quiere redondear.
 * @returns El mismo numero pero con maximo 2 decimales.
 */
function redondear(valor: number): number {
  return Math.round((valor + Number.EPSILON) * 100) / 100;
}

/**
 * Tasa de IVA estandar utilizada en Guatemala (12%).
 * Se deja como constante exportada para que pueda reutilizarse en otros
 * modulos sin tener que escribir el numero "quemado" en varias partes.
 */
export const TASA_IVA_GUATEMALA = 0.12;
