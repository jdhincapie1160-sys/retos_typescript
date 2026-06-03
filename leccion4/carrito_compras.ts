// 1. Crear el array vacío
const carrito = [];

// 2. Agregar tres productos al final con push
carrito.push("Camiseta", "Pantalón", "Zapatos");

// 3. Agregar uno al inicio con unshift
carrito.unshift("Gorra");

// 4. Quitar el último producto con pop (eliminaría "Zapatos")
const productoEliminado = carrito.pop();

// 5. Verificar si un producto está con includes
const tienePantalon = carrito.includes("Pantalón");

// 6. Mostrar el total de productos y el estado del carrito
console.log("¿El carrito tiene un Pantalón?:", tienePantalon); // true
console.log("Total de productos en el carrito:", carrito.length); // 3
console.log("Productos actuales:", carrito); // ['Gorra', 'Camiseta', 'Pantalón']