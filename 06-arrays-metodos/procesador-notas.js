const notasEstudiantes = [
  { nombre: "Juan", nota: 80 },
  { nombre: "María", nota: 67 },
  { nombre: "Pedro", nota: 69 },
  { nombre: "Ana", nota: 85 },
  { nombre: "Luis", nota: 90 },
  { nombre: "Sofía", nota: 75 },
];

// 1. Función dedicada solo a decidir y devolver la letra (sin console.log)
const clasificar = (nota) => {
  if (typeof nota !== "number" || nota < 0 || nota > 100) {
    return "Nota inválida";
  }

  if (nota >= 90) return "A";
  if (nota >= 80) return "B";
  if (nota >= 70) return "C";
  if (nota >= 60) return "D";
  return "F";
};

// 2. Transformamos el arreglo de objetos en un arreglo de letras
const letras = notasEstudiantes.map((estudiante) =>
  clasificar(estudiante.nota),
);
console.log("Letras:", letras);
// Salida: Letras: [ 'B', 'D', 'D', 'B', 'A', 'C' ]

// 3. Filtramos aprobados y sacamos solo sus nombres unidos por coma
const estudiantesAprobados = notasEstudiantes.filter(
  (estudiante) => estudiante.nota >= 70,
);

console.log(
  `Aprobados: ${estudiantesAprobados.map((e) => e.nombre).join(", ")}`,
);
// Salida: Aprobados: Juan, Ana, Luis, Sofía

// 4. Calculamos el promedio
const promedio =
  notasEstudiantes.reduce(
    (acumulador, estudiante) => acumulador + estudiante.nota,
    0,
  ) / notasEstudiantes.length;

console.log(`Promedio: ${promedio.toFixed(2)}`);
// Salida: Promedio: 77.67
