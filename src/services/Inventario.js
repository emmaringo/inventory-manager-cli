export default class Inventario{

    constructor(){
        this.productos = []
    }

    agregarProducto(producto){

        if (this.buscarProducto(producto.id)){
            throw new Error("El producto ya existe")
        }

        this.productos.push(producto)
        return "Producto creado exitosamente"
    }

    buscarProducto(id){
        for (const producto of this.productos){
            if (producto.id === id){
                return producto
            }

        }
    }

    eliminarProducto(id){
        for (const producto of this.productos){
            if (producto.id === id){
                this.productos.splice(this.productos.indexOf(producto), 1)
                return "Producto eliminado con exito"
            }
        }

        throw new Error("El producto no existe")
        
    }

    valorTotal(){
        let totalValor = 0
        for (const producto of this.productos){
                totalValor += producto.valorInventario()
                
        }
        return totalValor
    }

    listarProductos(){
        return [...this.productos]
    }
        
}