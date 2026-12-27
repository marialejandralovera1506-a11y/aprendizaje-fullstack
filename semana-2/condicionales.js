const activo = "BTC";
const precioCompra = 90000;
let precioActual = 95000;

if (precioActual > precioCompra) {
  console.log("Estás en GANANCIA en", activo);
} else {
  console.log("Estás en PÉRDIDA en", activo);
}