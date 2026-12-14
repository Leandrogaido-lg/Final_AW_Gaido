import { test } from "node:test";
import assert from "node:assert/strict";
import { calcularTotales, normalizar } from "../src/recursos/js/utilidades.js";
import { validarCampo } from "../src/recursos/js/validaciones.js";

test("cobra envío en pedidos chicos", () => {
    assert.deepEqual(calcularTotales(10000), { subtotal: 10000, envio: 4000, total: 13000 });
});

test("el envío es gratis desde $50.000", () => {
    assert.equal(calcularTotales(50000).envio, 0);
});

test("la búsqueda ignora tildes y mayúsculas", () => {
    assert.equal(normalizar("Cápsulas CAFÉ"), "capsulas cafe");
});

test("rechaza un teléfono inválido", () => {
    assert.notEqual(validarCampo("telefono", "abc"), "");
    assert.equal(validarCampo("telefono", "351 123-4567"), "");
});
