// Validaciones con JavaScript (complementan a las de HTML).

const reglas = {
    nombre: (v) => (v.trim().length >= 3 ? "" : "Ingresá al menos 3 letras."),
    telefono: (v) =>
        /^\+?\d{8,15}$/.test(v.replace(/[\s-]/g, "")) ? "" : "Ingresá un teléfono válido (8 a 15 números).",
    direccion: (v) => (v.trim().length >= 5 ? "" : "Ingresá la dirección completa."),
    mensaje: (v) => (v.trim().length >= 10 ? "" : "El mensaje debe tener al menos 10 caracteres."),
};

// Devuelve el texto del error, o "" si el valor es correcto.
export function validarCampo(nombre, valor) {
    return reglas[nombre]?.(valor) ?? "";
}

export function validarFormulario(form) {
    for (const campo of form.elements) {
        if (!reglas[campo.name]) continue;
        campo.setCustomValidity(validarCampo(campo.name, campo.value));
        // Al volver a escribir se borra el error.
        campo.oninput = () => campo.setCustomValidity("");
    }
    return form.reportValidity();
}
