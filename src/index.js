import Producto from "./models/Producto.js";
import Inventario from "./services/Inventario.js";

const inventario = new Inventario()
const teclado = new Producto(1, "Teclado", 75000, 5)
const monitor = new Producto(2, "Monitor", 450000, 10)

inventario.agregarProducto(teclado)
inventario.agregarProducto(monitor)

console.table(inventario.listarProductos())
console.log(inventario.valorTotal())