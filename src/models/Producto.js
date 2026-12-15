export default class Producto{
    constructor(id, nombre, precio, stock){
        if (!Number.isInteger(id) || id <= 0){
            throw new Error("El ID debe ser un número entero positivo")
        }

        if (!Number.isInteger(stock) || stock < 0){
            throw new Error("El stock debe ser un número entero no negativo")
        }

        this.id = id
        this.modificarNombre(nombre)
        this.modificarPrecio(precio)
        this.stock = stock
    }

    modificarNombre(nombreActualizado){

        if (!Number.isNaN(Number(nombreActualizado))){
            throw new Error("El nombre no puede ser solo numeros")
        }

        if (typeof(nombreActualizado) !== "string"){
            throw new Error("Debe ser una cadena de texto y puede contener números")
        }

        if (nombreActualizado.trim() === ""){
            throw new Error("No puede ser una cadena de texto vacia")
        }
        
        this.nombre = nombreActualizado
    }

    modificarPrecio(precioActualizado){
        if (!(Number.isFinite(precioActualizado))){
            throw new Error("El precio debe ser un número finito")
        }

        if (precioActualizado < 0){
            throw new Error("El precio no puede ser menor que 0")
        }

        this.precio = precioActualizado
    }

    agregarStock(cantidad){
        if (!Number.isInteger(cantidad) || cantidad <= 0){
            throw new Error("La cantidad debe ser un número entero positivo")
        }

        this.stock += cantidad
        return "Stock aumentado con éxito"
    }

    retirarStock(cantidad){
        if (!Number.isInteger(cantidad) || cantidad <= 0){
            throw new Error("La cantidad debe ser un número entero positivo")
        }

        if (cantidad > this.stock){
            throw new Error("No hay suficiente cantidad para retirar")
        }
        
        this.stock -= cantidad
        return "Stock disminuido con éxito"
    }

    valorInventario(){
       return this.precio * this.stock
    }
}
