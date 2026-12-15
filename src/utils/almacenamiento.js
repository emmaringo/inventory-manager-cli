import { readFile, writeFile, mkdir } from "node:fs/promises"

const RUTA_DIRECTORIO = new URL("../../data/", import.meta.url)
const RUTA_ARCHIVO = new URL("../../data/productos.json", import.meta.url)

//guarda los productos existentes en el archivo .json, si no existe la carpeta la crea 
export async function guardarProductos(productos){
    
    await mkdir(RUTA_DIRECTORIO, { recursive: true })

    const productosJson = JSON.stringify(productos, null, 4)
    await  writeFile(RUTA_ARCHIVO, productosJson, "utf8")
}


//carga los archivos del json y los devuelve en un array
export async function cargarProductos(){
    try{
        const contenido = await readFile(RUTA_ARCHIVO, "utf8")
        return  JSON.parse(contenido)

    } catch (error){
        if (error.code === "ENOENT"){
            return []
        } else{
            throw error
        }
    }
}