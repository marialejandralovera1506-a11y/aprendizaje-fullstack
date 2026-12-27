const activo = "BTC";
const stopLoss = 85000;
const takeProfit = 100000;
let precioActual = 93000;

if (precioActual >= takeProfit) {
  console.log("TAKE PROFIT alcanzado en", activo, "- Asegura la ganancia.");
} else if (precioActual <= stopLoss) {
  console.log("STOP LOSS alcanzado en", activo, "- Cierra la posición.");
} else {
  console.log(activo, "dentro del rango. Mantén la posición.");
}