# Actividad 2 - Calculo de IVA, Subtotal y Total con TypeScript

Proyecto de la Fundacion Kinal. Implementa en TypeScript la logica de
negocio basica de una venta: calcular el subtotal de los productos,
calcular el IVA correspondiente y obtener el total final a pagar.

## Estructura del proyecto

```
actividad2/
├── src/
│   ├── calculos.ts   -> Logica pura: subtotal, IVA y total
│   ├── main.ts        -> Punto de entrada, simula compras reales
│   └── test.ts         -> Pruebas manuales de las funciones
├── package.json
├── tsconfig.json
└── README.md
```

Se decidio separar el proyecto en tres archivos porque cada uno tiene una
responsabilidad distinta:

- **calculos.ts**: contiene unicamente las funciones de calculo
  (`calcularSubtotal`, `calcularIVA`, `calcularTotal`) junto con una
  funcion auxiliar privada para redondear decimales. Este modulo no
  imprime nada ni depende de ningun otro archivo, lo que lo hace facil
  de reutilizar en cualquier otra parte de una aplicacion.
- **main.ts**: importa las funciones de calculos.ts y las usa para
  simular varias compras de ejemplo, mostrando el desglose en consola.
- **test.ts**: importa las mismas funciones y las pone a prueba con
  datos esperados, para verificar que el comportamiento sea el correcto.

## Funciones principales

### calcularSubtotal(montos: number[]): number
Recibe un arreglo con los precios de los productos y devuelve la suma de
todos ellos. Si el arreglo viene vacio, devuelve 0.

### calcularIVA(subtotal: number, tasaIva: number): number
Recibe el subtotal y una tasa de impuesto en decimal (ejemplo: 0.12 para
un 12%) y devuelve el monto de IVA correspondiente. Lanza un error si el
subtotal o la tasa son negativos.

### calcularTotal(subtotal: number, iva: number): number
Recibe el subtotal y el IVA ya calculados y devuelve la suma de ambos,
que representa el total que el cliente debe pagar.

## Como instalar y ejecutar el proyecto

1. Instalar dependencias:
   ```
   npm install
   ```

2. Ejecutar la simulacion de compras (main.ts):
   ```
   npm start
   ```

3. Ejecutar las pruebas (test.ts):
   ```
   npm test
   ```

4. Compilar el proyecto a JavaScript (opcional):
   ```
   npm run build
   ```
   Esto genera los archivos compilados dentro de la carpeta `dist/`.

## Resultados de las pruebas

Al correr `npm test` se validan los siguientes casos:

- Suma correcta de varios montos para el subtotal.
- Subtotal de un arreglo vacio (debe dar 0).
- Subtotal con valores decimales.
- Calculo de IVA al 12% sobre un monto conocido.
- Calculo de IVA al 0%, para confirmar que no se altera el monto.
- Calculo del total combinando subtotal e IVA.

Todas las pruebas pasaron correctamente, lo que confirma que la logica
de calculo es consistente con lo esperado en la rubrica de la actividad.

## Conclusiones

Separar el proyecto en modulos por responsabilidad facilito bastante el
mantenimiento del codigo: al tener la logica de calculo aislada en
calculos.ts, se pudo probar de forma independiente sin necesidad de tocar
la parte de simulacion de compras en main.ts. Tambien quedo claro que
redondear los decimales es importante en este tipo de calculos, ya que
JavaScript por si solo puede generar resultados con muchos decimales al
sumar o multiplicar numeros con punto flotante.
