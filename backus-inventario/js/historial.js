
// =====================================
// HISTORIAL DE MOVIMIENTOS - BACKUS
// =====================================

function mostrarHistorial() {

    const movimientos = obtenerMovimientos();
    const busqueda = document.getElementById("buscarHistorial")
        .value.toLowerCase().trim();

    const tabla = document.getElementById("tablaHistorial");

    tabla.innerHTML = "";

    const filtrados = movimientos.filter(m =>
        m.material.toLowerCase().includes(busqueda) ||
        m.responsable.toLowerCase().includes(busqueda) ||
        m.codigo.toLowerCase().includes(busqueda)
    );

    if (filtrados.length === 0) {
        tabla.innerHTML = `
            <tr>
                <td colspan="5">No hay movimientos registrados.</td>
            </tr>
        `;
        return;
    }

    filtrados.slice().reverse().forEach(m => {

        const clase = m.tipo === "Entrada"
            ? "disponible"
            : "stock-bajo";

        tabla.innerHTML += `
            <tr>
                <td>${m.fecha}</td>
                <td>${m.material}</td>
                <td><span class="${clase}">${m.tipo}</span></td>
                <td>${m.cantidad}</td>
                <td>${m.responsable}</td>
            </tr>
        `;
    });
}
