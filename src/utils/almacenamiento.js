import { readFile, writeFile } from "node:fs/promises"

const RUTA_ARCHIVO = new URL("../../data/productos.json", import.meta.url)

export async function guardarProductos(productos){

    const productosJson = JSON.stringify(productos, null, 4)
    await  writeFile(RUTA_ARCHIVO, productosJson, "utf8")
}

export async function cargarProductos(){
    const contenido = await readFile(RUTA_ARCHIVO, "utf8")
    return  JSON.parse(contenido)
}