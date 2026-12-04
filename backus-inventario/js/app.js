
// =====================================
// APLICACION PRINCIPAL - BACKUS
// =====================================

// Navegación
function mostrarSeccion(id, boton) {

    document.querySelectorAll(".seccion").forEach(seccion => {
        seccion.classList.remove("activa");
    });

    document.getElementById(id).classList.add("activa");

    document.querySelectorAll(".sidebar nav button").forEach(b => {
        b.classList.remove("activo");
    });

    if (boton) boton.classList.add("activo");

    const titulos = {
        dashboard: "Dashboard",
        inventario: "Inventario",
        movimientos: "Movimientos",
        historial: "Historial"
    };

    document.getElementById("titulo").textContent = titulos[id];
}

// Actualizar indicadores
function actualizarDashboard() {

    const materiales = obtenerMateriales();
    const movimientos = obtenerMovimientos();

    const stockTotal = materiales.reduce(
        (total, m) => total + m.stock, 0
    );

    const entradas = movimientos
        .filter(m => m.tipo === "Entrada")
        .reduce((total, m) => total + m.cantidad, 0);

    const salidas = movimientos
        .filter(m => m.tipo === "Salida")
        .reduce((total, m) => total + m.cantidad, 0);

    document.getElementById("totalMateriales").textContent =
        materiales.length;

    document.getElementById("totalStock").textContent =
        stockTotal;

    document.getElementById("totalEntradas").textContent =
        entradas;

    document.getElementById("totalSalidas").textContent =
        salidas;

    // Alertas de stock bajo
    const alertas = document.getElementById("alertasStock");

    const bajos = materiales.filter(
        m => m.stock <= m.stockMinimo
    );

    alertas.innerHTML = bajos.length
        ? bajos.map(m => `
            <p>⚠️ ${m.nombre} - Stock disponible: ${m.stock}</p>
        `).join("")
        : "<p>No hay materiales con stock bajo.</p>";

    // Movimientos recientes
    const recientes = document.getElementById("movimientosRecientes");

    recientes.innerHTML = movimientos.length
        ? movimientos.slice(-5).reverse().map(m => `
            <p>${m.fecha} | ${m.material} | ${m.tipo}: ${m.cantidad} unidades</p>
        `).join("")
        : "<p>No hay movimientos registrados.</p>";
}

// Inicializar aplicación
document.addEventListener("DOMContentLoaded", function() {

    actualizarSelectMateriales();
    mostrarInventario();
    mostrarHistorial();
    actualizarDashboard();

});
