# Molido Café — Proyecto final de Aplicaciones Web 1

Molido Café es una aplicación web para consultar productos de cafetería, armar un carrito y realizar un pedido. Está desarrollada con HTML, CSS y JavaScript.

## Funciones principales

- Catálogo cargado desde un archivo JSON.
- Búsqueda, filtros y ordenamiento de productos.
- Carrito con opciones para cambiar cantidades y eliminar productos.
- Conservación del carrito mediante `localStorage`.
- Formulario de pedido y página de confirmación.
- Formulario de contacto con validación.
- Diseño adaptable a distintos tamaños de pantalla.

## Tecnologías

- HTML5
- CSS3
- JavaScript con módulos ES
- JSON
- `localStorage`
- Five Server para ejecutar el sitio localmente

## Organización del proyecto

- `index.html`: página de inicio.
- `src/`: páginas de catálogo, carrito, pedido, confirmación y contacto.
- `src/recursos/estilos/`: hoja de estilos.
- `src/recursos/imagenes/`: imágenes del sitio.
- `src/recursos/js/`: módulos JavaScript.
- `src/recursos/js/datos/productos.json`: datos usados para mostrar el catálogo.

## Cómo ejecutarlo

Abrir la carpeta principal del proyecto en Visual Studio Code e iniciar Five Server desde esa carpeta. Luego, abrir en el navegador la dirección que muestra Five Server.

## Alcance

Es una aplicación de práctica sin conexión a un sistema de pagos ni envío real de correos.