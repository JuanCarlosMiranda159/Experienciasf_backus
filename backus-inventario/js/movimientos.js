
// =====================================
// MOVIMIENTOS DE INVENTARIO - BACKUS
// =====================================

// Establecer fecha actual
document.getElementById("fechaMovimiento").value =
    new Date().toISOString().split("T")[0];


// Registrar entrada o salida
document.getElementById("formMovimiento").addEventListener("submit", function(e) {

    e.preventDefault();

    const materialId = document.getElementById("materialMovimiento").value;
    const tipo = document.getElementById("tipoMovimiento").value;
    const cantidad = Number(document.getElementById("cantidadMovimiento").value);
    const responsable = document.getElementById("responsable").value.trim();
    const fecha = document.getElementById("fechaMovimiento").value;

    const materiales = obtenerMateriales();
    const movimientos = obtenerMovimientos();

    const material = materiales.find(m => m.id === materialId);

    if (!material) {
        alert("Selecciona un material válido.");
        return;
    }

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        alert("Ingresa una cantidad válida.");
        return;
    }

    if (!responsable || !fecha) {
        alert("Completa todos los campos.");
        return;
    }

    // Validar que exista stock suficiente
    if (tipo === "Salida" && cantidad > material.stock) {
        alert("No hay suficiente stock para realizar esta salida.");
        return;
    }

    // Actualizar existencias
    if (tipo === "Entrada") {
        material.stock += cantidad;
    } else {
        material.stock -= cantidad;
    }

    // Crear registro
    const nuevoMovimiento = {
        id: generarID(),
        materialId: material.id,
        codigo: material.codigo,
        material: material.nombre,
        tipo: tipo,
        cantidad: cantidad,
        responsable: responsable,
        fecha: fecha
    };

    // Guardar información
    movimientos.push(nuevoMovimiento);

    guardarMateriales(materiales);
    guardarMovimientos(movimientos);

    // Actualizar pantalla
    this.reset();

    document.getElementById("fechaMovimiento").value =
        new Date().toISOString().split("T")[0];

    actualizarSelectMateriales();
    mostrarInventario();
    mostrarHistorial();
    actualizarDashboard();

    alert("Movimiento registrado correctamente.");
});
