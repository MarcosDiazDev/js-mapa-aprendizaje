// Ejercicio 1: Imprimir los números del 1 al 10 saltando los múltiplos de 3
for (let i = 1; i <= 10; i++) {
  if (i === 3 || i === 6 || i === 9) continue;
  console.log({ i });
}

// Ejercicio 2: Imprimir el array en mayúsculas
const animales = ["gato", "perro", "loro", "pez", "conejo"];
for (const animal of animales) {
  console.log(animal.toUpperCase());
}

// Ejercicio 3: Imprimir las propiedades de un objeto
const persona = { nombre: "Marcos", edad: 20 };
for (const clave in persona) {
  console.log(`${clave}: ${persona[clave]}`);
}

// Ejercicio 4: Imprimir los números del 1 al 100 y su suma acumulada
let n = 1;
let suma = 0;
while (suma <= 99) {
  let j = n++;
  suma = j + n;
  console.log(`${suma}`);
}


