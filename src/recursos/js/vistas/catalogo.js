// Vista del catálogo: carga, filtra y muestra los productos.
import { crearElemento, normalizar } from "../utilidades.js";
import { crearTarjeta } from "./tarjeta.js";

const ordenadores = {
    relevancia: () => 0,
    precio_asc: (a, b) => a.precio - b.precio,
    precio_desc: (a, b) => b.precio - a.precio,
    nombre_asc: (a, b) => a.nombre.localeCompare(b.nombre, "es"),
    nombre_desc: (a, b) => b.nombre.localeCompare(a.nombre, "es"),
};

function leerFiltros(form) {
    const datos = new FormData(form);
    const categorias = new Set(datos.getAll("categoria"));

    const categoriaSelect = datos.get("categoria_busqueda");
    if (categoriaSelect) {
        categorias.add(categoriaSelect);
    }

    return {
        texto: normalizar(datos.get("buscar") ?? "").trim(),
        categorias,
        origenes: new Set(datos.getAll("origen")),
        precioMax: Number(datos.get("precio")),
        orden: datos.get("orden") ?? "relevancia",
    };
}

function filtrarProductos(productos, filtros) {
    const comparar = ordenadores[filtros.orden] ?? ordenadores.relevancia;

    return productos
        .filter((producto) =>
            !filtros.texto ||
            normalizar(producto.nombre + " " + producto.detalle)
                .includes(filtros.texto)
        )
        .filter((producto) =>
            filtros.categorias.size === 0 ||
            filtros.categorias.has(producto.categoria)
        )
        .filter((producto) =>
            filtros.origenes.size === 0 ||
            filtros.origenes.has(producto.origen)
        )
        .filter((producto) => producto.precio <= filtros.precioMax)
        .sort(comparar);
}

function renderizar(contenedor, lista, secciones) {
    contenedor.replaceChildren();

    if (lista.length === 0) {
        contenedor.append(
            crearElemento(
                "p",
                "catalogo__vacio",
                "No encontramos productos con esos filtros."
            )
        );
        return;
    }

    for (const seccionInfo of secciones) {
        const productosSeccion = lista.filter(
            (producto) => producto.seccion === seccionInfo.id
        );

        if (productosSeccion.length === 0) continue;

        const seccion = crearElemento("section", "seccion categoria");
        const grilla = crearElemento("div", "grilla");

        grilla.append(...productosSeccion.map(crearTarjeta));

        seccion.append(
            crearElemento("h2", "seccion__titulo", seccionInfo.titulo),
            grilla
        );

        contenedor.append(seccion);
    }
}

export async function iniciarCatalogo() {
    const formulario = document.querySelector(".buscador__form");
    const contenedor = document.querySelector("#catalogo");
    const salidaPrecio = document.querySelector("#precio-valor");

    if (!formulario || !contenedor) return;

    try {
        const respuesta = await fetch(
            "./recursos/js/datos/productos.json"
        );

        if (!respuesta.ok) {
            throw new Error("No se pudieron cargar los productos.");
        }

        const datos = await respuesta.json();
        const productos = datos.productos;
        const secciones = datos.secciones;

        const actualizarCatalogo = () => {
            const filtros = leerFiltros(formulario);

            if (salidaPrecio) {
                salidaPrecio.textContent =
                    "Hasta $" + filtros.precioMax.toLocaleString("es-AR");
            }

            const productosFiltrados = filtrarProductos(productos, filtros);

            renderizar(contenedor, productosFiltrados, secciones);
        };

        formulario.addEventListener("input", actualizarCatalogo);

        formulario.addEventListener("submit", (evento) => {
            evento.preventDefault();
        });

        formulario.addEventListener("reset", () => {
            setTimeout(actualizarCatalogo);
        });

        actualizarCatalogo();
    } catch (error) {
        contenedor.textContent =
            "No pudimos cargar los productos. Intentá nuevamente más tarde.";

        console.error("Error al cargar el catálogo:", error);
    }
}