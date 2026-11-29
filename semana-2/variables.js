// Esto es un comentario: JavaScript lo ignora. Sirve para explicar el código.

const activo = "BTC";        // const = no va a cambiar
let precio = 90000;          // let = puede cambiar
let cantidad = 0.5;

console.log("Activo:", activo);
console.log("Precio:", precio);
console.log("Cantidad:", cantidad);
console.log("Valor total:", precio * cantidad);

// Tipos de datos
let enGanancia = true;

console.log(typeof activo);
console.log(typeof precio);
console.log(typeof enGanancia);

// Cambiar una variable let
precio = 95000;
console.log("Nuevo precio:", precio);
console.log("Nuevo valor total:", precio * cantidad);