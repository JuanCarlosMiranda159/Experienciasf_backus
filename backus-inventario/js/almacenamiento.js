
// =====================================
// ALMACENAMIENTO LOCAL - BACKUS
// =====================================

const CLAVE_MATERIALES = "backus_materiales";
const CLAVE_MOVIMIENTOS = "backus_movimientos";

// Recuperar materiales
function obtenerMateriales() {
    return JSON.parse(localStorage.getItem(CLAVE_MATERIALES)) || [];
}

// Guardar materiales
function guardarMateriales(materiales) {
    localStorage.setItem(CLAVE_MATERIALES, JSON.stringify(materiales));
}

// Recuperar movimientos
function obtenerMovimientos() {
    return JSON.parse(localStorage.getItem(CLAVE_MOVIMIENTOS)) || [];
}

// Guardar movimientos
function guardarMovimientos(movimientos) {
    localStorage.setItem(CLAVE_MOVIMIENTOS, JSON.stringify(movimientos));
}

// Generar identificadores
function generarID() {
    return Date.now().toString() + Math.random().toString(16).slice(2);
}
