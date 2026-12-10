export default class Producto{
    constructor(id, nombre, precio, stock){
        this.id = id
        this.nombre = nombre
        this.precio = precio
        this.stock = stock
    }

    agregarStock(cantidad){
        if (cantidad <= 0) {
            throw new Error("Cantidad a agregar invalida")
        }
            
        this.stock += cantidad

    }

    retirarStock(cantidad){
        if ((this.stock - cantidad) < 0 ){
            throw new Error("No hay suficiente cantidad para retirar")
        }else if (cantidad <= 0){
            throw new Error("Debe ser un número positivo")
        }

        this.stock -= cantidad

    }

    valorInventario(){
       return this.precio * this.stock
    }
}