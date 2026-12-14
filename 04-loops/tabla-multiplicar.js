// 1. Tabla de multiplicar del 7 (del 1 al 10)
const numero = 7;

for (let i = 1; i <= 10; i++) {
  console.log(`${numero} x ${i} = ${numero * i}`);
}

// 2. Suma de los elementos de un array con for...of
const numeros = [1, 2, 3, 4, 5];
let suma = 0;

for (const n of numeros) {
  suma += n;
}

console.log(`La suma total es: ${suma}`);
