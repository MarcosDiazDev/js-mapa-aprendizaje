//sumar 2 numers
function sumar(a, b) {
  return a + b;
}

//resta 2 numeros
function restar(a, b) {
  return a - b;
}

// verifica si es par o es impar
const esPar = (n) => n % 2 === 0;

// capitalizar (pone en mayus) la primera letra de un string
const capitalizar = (texto) => texto.charAt(0).toUpperCase() + texto.slice(1);

//calcular promedio de un array de numeros
const promedio = (...numeros) => {
  let total = 0;
  for (const n of numeros) total += n;
  return total / numeros.length;
};

// mostrar las funciones

console.log(Sumar(5, 3)); // 8
console.log(Restar(10, 4)); // 6
console.log(esPar(4)); // true
console.log(capitalizar("hola")); // "Hola"
console.log(promedio(100, 85, 89, 90)); // 91
