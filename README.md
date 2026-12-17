# Inventory Manager CLI

Aplicación de gestión de inventario mediante una interfaz de línea de comandos (CLI), desarrollada con JavaScript y Node.js.

Permite administrar productos, controlar existencias y consultar el valor total del inventario, conservando los datos mediante archivos JSON.

Este proyecto fue desarrollado manualmente por mí, desde la lógica del programa hasta su implementación y las pruebas de funcionamiento.

La inteligencia artificial se utilizó únicamente como herramienta de apoyo para resolver dudas, recibir retroalimentación y obtener orientación cuando encontraba dificultades durante el desarrollo.

El objetivo principal fue fortalecer mis habilidades de programación, resolución de problemas y aprendizaje autónomo.

## Funcionalidades

- Registro, consulta, modificación y eliminación de productos.
- Gestión de entradas y salidas de stock.
- Cálculo del valor total del inventario.
- Persistencia automática de datos en JSON.
- Validación de datos y manejo de errores.
- Menú interactivo desde la terminal.

## Tecnologías

- JavaScript (ES Modules).
- Node.js.
- JSON.
- Git.

El proyecto utiliza exclusivamente módulos nativos de Node.js, sin dependencias externas.

## Instalación y ejecución

Requisitos: tener Node.js instalado.

```bash
git clone https://github.com/emmaringo/inventory-manager-cli.git
cd inventory-manager-cli
npm start
```

## Estructura del proyecto

```text
inventory-manager-cli/
├── data/
│   └── productos.json
├── src/
│   ├── models/
│   │   └── Producto.js
│   ├── services/
│   │   └── Inventario.js
│   ├── utils/
│   │   └── almacenamiento.js
│   └── index.js
├── .gitignore
├── package.json
└── README.md
```

## Conceptos aplicados

- Programación orientada a objetos.
- Programación asíncrona con async/await.
- Separación de responsabilidades.
- Manipulación de archivos.
- Manejo de excepciones.
- Validación de datos.

## Programa en funcionamiento

### Menú principal

![Menú principal](docs/screenshots/menu.png)

### Listado de productos

![Listado de productos](docs/screenshots/productos.png)

### Valor total del inventario

![Valor del inventario](docs/screenshots/valor-inventario.png)

## Autor

Desarrollado por [Emmanuel Blandón](https://github.com/emmaringo).
