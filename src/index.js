import Producto from "./models/Producto.js";
import Inventario from "./services/Inventario.js";
import { createInterface } from "node:readline/promises";
import { guardarProductos, cargarProductos } from "./utils/almacenamiento.js";

const rl = createInterface({
    input: process.stdin,
    output: process.stdout
})

const inventario = new Inventario()


//inicia el inventario en base al array obtenido de cargarProductos
async function inicializarInventario(){
    const productos = await cargarProductos()

    for (const prod of productos){
        const producto = new Producto(prod.id, prod.nombre, prod.precio, prod.stock)
        inventario.agregarProducto(producto)
    }
}


//Funcion principal que muestra el menu de opciones
async function mostrarMenu(){
    let salir = false

    while (!salir){
        console.log(`===== GESTOR DE INVENTARIO =====
 
        1. Registrar producto
        2. Listar productos
        3. Buscar producto
        4. Modificar producto
        5. Eliminar producto
        6. Agregar stock
        7. Retirar stock
        8. Consultar valor total
        9. Salir

        `)
        const opcion = Number(await rl.question("Seleccione una opcion: "))
        try{
            switch(opcion){
                case 1:
                    await registrarProducto()
                    break

                case 2: 
                    listarProductos()
                    break
                
                case 3:
                    await buscarProducto()
                    break
    
                case 4:
                    await modificarProducto()
                    break
                
                case 5:
                    await eliminarProducto()
                    break
    
                case 6:
                    await agregarStock()
                    break
    
                case 7: 
                    await retirarStock()
                    break
    
                case 8:
                    consultarValorTotal()
                    break
                
                case 9:
                    console.log("Chao")
                    salir = true
                    break
                
                default:
                    console.log("Opción invalida")
    
            }
        } catch (error){
            console.error("Error:", error.message)
        }
    }
    rl.close()
}

//Funcion para registrar un nuevo producto al inventario, le pide al usuario los diferentes atributos mediante rl.question y asincronia
async function registrarProducto() {
    
    const id = await solicitarNumero("Id del producto: ")
    const nombre = await rl.question("Nombre del producto: ")
    const precio = await solicitarNumero("Precio del producto: ")
    const stock = await solicitarNumero("Stock del producto: ")
    

    const producto = new Producto(id, nombre, precio, stock)
    console.log(inventario.agregarProducto(producto))
    await guardarProductos(inventario.listarProductos())

}

//Funcion que muestra todos los productos disponibles en el inventario mediante una tabla
function listarProductos(){

    const lista = inventario.listarProductos()
    if (lista.length === 0){
        throw new Error("No hay productos disponibles")
    } 

    
    console.table(lista)
    return lista
    
}

//Funcion para solicitar un producto, uso esta funcion en las otras funciones como filtrado por ID
async function solicitarProducto() {

    const idProd = await solicitarNumero("ID del producto a solicitar: ")

    if (Number.isNaN(idProd)){
        throw new Error("El ID debe ser un número")
    }

    const producto = inventario.buscarProducto(idProd)

    if (producto === undefined){
        throw new Error("El producto no existe")
    }

    return producto

}

async function solicitarNumero(pregunta){
    const respuesta = (await rl.question(pregunta)).trim()

    if (respuesta === ""){
        throw new Error("Debe introducir un número")
    }

    return Number(respuesta)
}


//Funcion que busca un producto en especifico y lo muestra
async function buscarProducto(){
    const producto = await solicitarProducto()

    console.table([producto])
}


//Funcion que sirve para modificar el nombre y/o precio de un producto solicitado mediante la funcion anterior
async function modificarProducto(){
    const producto = await solicitarProducto()
    console.table([producto])

    console.log(`== Modificar ==
 
        1. Modificar nombre
        2. Modificar precio
        3. Cancelar

    `)

    const opcion = Number(await rl.question("Seleccione una opción: "))

    switch (opcion){
        case 1:{
            const nuevoNombre = await rl.question("Nuevo nombre: ")

            producto.modificarNombre(nuevoNombre)
            console.log(`Nombre actualizado con exito`)
            break
            
        }

        case 2: {
            const nuevoPrecio = await solicitarNumero("Nuevo precio del producto: ")

            producto.modificarPrecio(nuevoPrecio)
            console.log(`Precio actualizado con exito`)
            break
            
        }
        case 3:
            console.log("Saliendo")
            return
        
        default:
            throw new Error("Opción invalida")
    }

    console.table([producto])
    await guardarProductos(inventario.listarProductos())

}

//Funcion para eliminar por completo un elemento
async function eliminarProducto(){

    const producto = await solicitarProducto()

    console.log(`
        ID: ${producto.id}
        Producto: ${producto.nombre}
        `)
    
    const confirmar = (await rl.question("¿Desea eliminar el producto? (s/n): ")).trim().toLowerCase()

    if (confirmar === "s"){
        console.log(inventario.eliminarProducto(producto.id))
        await guardarProductos(inventario.listarProductos())
        return
    } else {
        console.log("Cancelado. ")
        return
    }
}

//Funcion para agregar stock
async function agregarStock(){
    const producto = await solicitarProducto()

    console.table([producto])

    const cantidadAgregar = await solicitarNumero("Stock a agregar: ")
    
    console.log(producto.agregarStock(cantidadAgregar))
    console.table([producto])
    await guardarProductos(inventario.listarProductos())
}


//Funcion para retirar stock
async function retirarStock(){
    const producto = await solicitarProducto()

    console.table([producto])

    const cantidadRetirar = await solicitarNumero("Stock a retirar: ")

    console.log(producto.retirarStock(cantidadRetirar))
    console.table([producto])
    await guardarProductos(inventario.listarProductos())
}

//Funcion que muestra mediante una tabla todos sus productos y suma su valor para mostrar el valor total del inventario
function consultarValorTotal(){
    const productos = inventario.listarProductos()

    if (productos.length === 0){
        console.log("No hay productos disponibles")
        return
    }

    const tabla = productos.map(producto => {
        return {
            ...producto,
            subtotal: producto.valorInventario(),
        }
    })

    console.table(tabla)
    console.log(`Valor total: ${inventario.valorTotal().toLocaleString("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0
    })}`)
}


try{
    await inicializarInventario()
    await mostrarMenu()
} catch (error){
    console.error("Error:", error.message)
    rl.close()
    process.exitCode = 1
}