// Funciones auxiliares reutilizables (sin acceso al DOM de una página en particular).
 
export const COSTO_ENVIO = 3000;
export const ENVIO_GRATIS_DESDE = 50000;
 
export function formatearPrecio(valor) {
    return "$" + valor.toLocaleString("es-AR");
}
 
export function calcularTotales(subtotal) {
    const envio = subtotal === 0 || subtotal >= ENVIO_GRATIS_DESDE ? 0 : COSTO_ENVIO;
    return { subtotal, envio, total: subtotal + envio };
}
 
// Crea un elemento con clase y texto. Evita repetir createElement en cada vista.
export function crearElemento(etiqueta, clase, texto) {
    const el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (texto !== undefined) el.textContent = texto;
    return el;
}
 
export function normalizar(texto) {
    return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export const NUMERO_WHATSAPP = "2974242572";

export function crearEnlaceWhatsApp(pedido, numero = NUMERO_WHATSAPP) {
    const mensaje = [
        `Pedido ${pedido.numero} - Molido Café`,
        ...pedido.items.map((i) => `${i.cantidad} x ${i.nombre} (${formatearPrecio(i.subtotal)})`),
        `Envío: ${formatearPrecio(pedido.envio)}`,
        `Total: ${formatearPrecio(pedido.total)}`,
        `Cliente: ${pedido.cliente.nombre} - ${pedido.cliente.telefono}`,
        `Dirección: ${pedido.cliente.direccion}`,
        `Pago: ${pedido.cliente.pago}`,
        pedido.cliente.notas ? `Notas: ${pedido.cliente.notas}` : "",
    ].filter(Boolean).join("\n");
    return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
}