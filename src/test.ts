// Pruebas manuales para las funciones de calculos.ts
// No se uso ninguna libreria de testing (como Jest) para mantener el
// proyecto simple, pero la logica es la misma: comparar el resultado
// obtenido contra el resultado esperado y avisar si algo no cuadra.

import { calcularSubtotal, calcularIVA, calcularTotal } from "./calculos";

/**
 * Compara un valor obtenido contra un valor esperado y muestra en consola
 * si la prueba paso o fallo.
 *
 * @param nombrePrueba - Texto descriptivo de lo que se esta probando.
 * @param obtenido - Resultado que devolvio la funcion bajo prueba.
 * @param esperado - Resultado que se esperaba obtener.
 */
function verificar(nombrePrueba: string, obtenido: number, esperado: number): void {
  const paso = obtenido === esperado;
  const estado = paso ? "OK" : "FALLO";
  console.log(`[${estado}] ${nombrePrueba} -> obtenido: ${obtenido}, esperado: ${esperado}`);
}

console.log("Iniciando pruebas de calculos.ts");
console.log("===================================");

// Prueba 1: subtotal con varios productos
verificar("Subtotal de [100, 200, 50]", calcularSubtotal([100, 200, 50]), 350);

// Prueba 2: subtotal con arreglo vacio
verificar("Subtotal de arreglo vacio", calcularSubtotal([]), 0);

// Prueba 3: subtotal con decimales
verificar("Subtotal de [10.5, 20.25]", calcularSubtotal([10.5, 20.25]), 30.75);

// Prueba 4: IVA del 12% sobre 1000
verificar("IVA de 1000 al 12%", calcularIVA(1000, 0.12), 120);

// Prueba 5: IVA del 0% (caso limite, no deberia agregar nada)
verificar("IVA de 500 al 0%", calcularIVA(500, 0), 0);

// Prueba 6: total final sumando subtotal e IVA
verificar("Total de subtotal 1000 mas IVA 120", calcularTotal(1000, 120), 1120);

console.log("===================================");
console.log("Pruebas finalizadas");
