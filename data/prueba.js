import { readFile, writeFile } from "node:fs/promises"

const productos = [
    {id: 1, nombre: "Teclado", precio: 75000, stock: 5},
    {id: 2, nombre: "Mouse", precio: 10000, stock: 12}
]

const jeisonprod = JSON.stringify(productos, null, 4)

await  writeFile("prueba.json", jeisonprod, "utf8")

const contenido = await readFile("prueba.json", "utf8")

console.log(contenido)

const jeisontoarray = JSON.parse(contenido)

console.table(jeisontoarray)