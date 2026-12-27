const operaciones = [150, -80, 220, -50, 300, -120, 90, 45];

console.log("Total de operaciones:", operaciones.length);
console.log("Primera operación:", operaciones[0]);

for (let i = 0; i < operaciones.length; i++) {
  console.log("Operación", i + 1, ":", operaciones[i]);
}
let total = 0;
let ganadoras = 0;

for (let i = 0; i < operaciones.length; i++) {
  total = total + operaciones[i];

  if (operaciones[i] > 0) {
    ganadoras = ganadoras + 1;
  }
}

console.log("Ganancia total:", total);
console.log("Operaciones ganadoras:", ganadoras, "de", operaciones.length);
console.log("Tasa de aciertos:", (ganadoras / operaciones.length) * 100, "%");