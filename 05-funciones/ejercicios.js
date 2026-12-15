// ejercicio 1: Crear una función que reciba dos números y devuelva su suma

//Declaracion
function sumar(a, b) {
  return a + b;
}
console.log(sumar(2, 3));

//Expresion
const sumar2 = function (a, b) {
  return a + b;
};
console.log(sumar2(5, 7));

//Arrow function
const sumar3 = (a, b) => a + b;
console.log(sumar3(10, 15));

//Ejercicio 2:

function saludar(nombre) {
  return `Hola ${nombre}`;
}

console.log(saludar("Juan"));
console.log(saludar());
//Ejercicio 3

const sumarTodos = (...numeros) => {
  let total = 0;
  for (const n of numeros) total += n;
  return total;
};

sumarTodos(1, 2, 3, 4, 5, 6); // 21
console.log(sumarTodos(1, 2, 3, 4, 5, 6)); // 21

//ejerccio 4

// 1. Llamada a una función tradicional antes de definirla
saludarTradicional(); // Funciona correctamente: imprime "Hola desde function"

function saludarTradicional() {
  console.log("Hola desde function");
}

// 2. Llamada a una arrow function guardada en const antes de definirla
saludarFlecha();
/* 
  ERROR: ReferenceError: Cannot access 'saludarFlecha' before initialization
  
  por el hoisting, las funciones tradicionales se elevan al inicio del contexto de ejecución, 
  mientras que las arrow functions asignadas a variables no se elevan y no pueden ser llamadas antes de su definicion
*/

const saludarFlecha = () => {
  console.log("Hola desde arrow function");
};
