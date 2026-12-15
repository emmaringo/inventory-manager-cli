export default class Inventario{

    constructor(){
        this.productos = []
    }

    //metodo que permite agregar productos al inventario
    agregarProducto(producto){

        if (this.buscarProducto(producto.id)){
            throw new Error("El producto ya existe")
        }

        this.productos.push(producto)
        return "Producto creado exitosamente"
    }


    //metodo que permite buscar productos filtrando por el ID
    buscarProducto(id){
        for (const producto of this.productos){
            if (producto.id === id){
                return producto
            }

        }
    }


    //metodo que permite eliminar productos filtrado por el ID
    eliminarProducto(id){
        for (const producto of this.productos){
            if (producto.id === id){
                this.productos.splice(this.productos.indexOf(producto), 1)
                return "Producto eliminado con exito"
            }
        }

        throw new Error("El producto no existe")
        
    }


    //metodo que devuelve el valor total de todos los productos del inventario
    valorTotal(){
        let totalValor = 0
        for (const producto of this.productos){
                totalValor += producto.valorInventario()
                
        }
        return totalValor
    }


    //devuelve una array con todos los productos
    listarProductos(){
        return [...this.productos]
    }
        
}