// Ejercicio 1: Crea un array de 4 frutas y usa push, pop, unshift y shift en ese orden, imprimiendo el array después de cada uno.Crea un array de 4 frutas y usa push, pop, unshift y shift en ese orden, imprimiendo el array después de cada uno.
const frutas = ["manzana", "banana", "cereza", "durazno"];

frutas.push("kiwi");
console.log(frutas);

frutas.pop();
console.log(frutas);

frutas.unshift("naranja");
console.log(frutas);

frutas.shift();
console.log(frutas);

// Ejercicio 2: Con const nums = [5, 8, 12, 3, 20];, usa slice(1, 3) y splice(1, 1). Imprime el resultado de cada uno y el array original después, y anota en un comentario cuál modificó el original.

const nums = [5, 8, 12, 3, 20];

console.log(nums.slice(1, 3));

console.log(nums.splice(1, 1)); // el metodo .splice modifico el array original

console.log(nums);

// Ejercicio 3: usa map para duplicar cada numero de nums

console.log(nums.map((n) => n * 2));

// Ejercicio 4: usa filter para quedarte con los numeros mayores a 5

console.log(nums.filter((n) => n > 5));

// Ejercicio 5: usa reduce para sumar todos los numeros de nums

console.log(nums.reduce((acumulador, n) => acumulador + n, 0));

// Ejercicio 6: usa find para encontrar el primer numero mayor a 10 y some/every para comprobar si alguno o todos son pares

console.log(nums.find((n) => n > 10));
console.log(nums.some((n) => n % 2 === 0));
console.log(nums.every((n) => n % 2 === 0));

/* Ejercicio 7: Antes de ejecutarlo, predice la salida (con la traza), y luego compara: const datos = [1, 2, 3, 4, 5, 6];
    const resultado = datos
    .filter((n) => n % 2 === 1)
    .map((n) => n * 3);
    console.log(resultado);
    console.log(datos); */

//La salida final en consola es [ 3, 9, 15 ] y [ 1, 2, 3, 4, 5, 6 ]
//La traza es la siguiente:
//1. Se crea el array datos con los numeros del 1 al 6.
//2. Se aplica el metodo filter para quedarse con los numeros impares, resultando en [1, 3, 5].
//3. Se aplica el metodo map para multiplicar cada numero por 3, resultando en [3, 9, 15].
