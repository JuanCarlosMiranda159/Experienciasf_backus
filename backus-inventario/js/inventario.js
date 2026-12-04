
// =====================================
// GESTION DE INVENTARIO - BACKUS
// =====================================

// Registrar un nuevo material
document.getElementById("formMaterial").addEventListener("submit", function(e) {
    e.preventDefault();

    const materiales = obtenerMateriales();

    const codigo = document.getElementById("codigo").value.trim();
    const nombre = document.getElementById("nombre").value.trim();
    const ubicacion = document.getElementById("ubicacion").value.trim();
    const stock = Number(document.getElementById("stockInicial").value);
    const stockMinimo = Number(document.getElementById("stockMinimo").value);

    if (!codigo || !nombre || !ubicacion || stock < 0 || stockMinimo < 0) {
        alert("Completa correctamente todos los campos.");
        return;
    }

    // Evitar códigos repetidos
    if (materiales.some(m => m.codigo.toLowerCase() === codigo.toLowerCase())) {
        alert("Ya existe un material con ese código.");
        return;
    }

    const nuevoMaterial = {
        id: generarID(),
        codigo,
        nombre,
        ubicacion,
        stock,
        stockMinimo
    };

    materiales.push(nuevoMaterial);

    guardarMateriales(materiales);

    this.reset();

    mostrarInventario();

    if (typeof actualizarSelectMateriales === "function") {
        actualizarSelectMateriales();
    }

    if (typeof actualizarDashboard === "function") {
        actualizarDashboard();
    }

    alert("Material registrado correctamente.");
});


// Mostrar inventario en la tabla
function mostrarInventario() {

    const materiales = obtenerMateriales();

    const busqueda = document.getElementById("buscarMaterial")
        .value.toLowerCase().trim();

    const tabla = document.getElementById("tablaInventario");

    tabla.innerHTML = "";

    const filtrados = materiales.filter(m =>
        m.codigo.toLowerCase().includes(busqueda) ||
        m.nombre.toLowerCase().includes(busqueda)
    );

    if (filtrados.length === 0) {
        tabla.innerHTML = `
            <tr>
                <td colspan="6">No se encontraron materiales.</td>
            </tr>
        `;
        return;
    }

    filtrados.forEach(material => {

        const estado = material.stock <= material.stockMinimo
            ? '<span class="stock-bajo">Stock bajo</span>'
            : '<span class="disponible">Disponible</span>';

        tabla.innerHTML += `
            <tr>
                <td>${material.codigo}</td>
                <td>${material.nombre}</td>
                <td>${material.ubicacion}</td>
                <td>${material.stock}</td>
                <td>${estado}</td>
                <td>
                    <button onclick="editarMaterial('${material.id}')">
                        Editar
                    </button>
                    <button onclick="eliminarMaterial('${material.id}')">
                        Eliminar
                    </button>
                </td>
            </tr>
        `;
    });
}


// Editar material
function editarMaterial(id) {

    const materiales = obtenerMateriales();

    const material = materiales.find(m => m.id === id);

    if (!material) return;

    const nombre = prompt("Descripción del material:", material.nombre);

    if (nombre === null) return;

    const ubicacion = prompt("Ubicación:", material.ubicacion);

    if (ubicacion === null) return;

    if (!nombre.trim() || !ubicacion.trim()) {
        alert("Los campos no pueden quedar vacíos.");
        return;
    }

    material.nombre = nombre.trim();
    material.ubicacion = ubicacion.trim();

    guardarMateriales(materiales);

    mostrarInventario();

    if (typeof actualizarDashboard === "function") {
        actualizarDashboard();
    }

    alert("Material actualizado correctamente.");
}


// Eliminar material
function eliminarMaterial(id) {

    const confirmar = confirm(
        "¿Estás seguro de eliminar este material?"
    );

    if (!confirmar) return;

    const movimientos = obtenerMovimientos();

    if (movimientos.some(m => m.materialId === id)) {
        alert("No se puede eliminar: este material tiene movimientos registrados.");
        return;
    }

    const materiales = obtenerMateriales()
        .filter(m => m.id !== id);

    guardarMateriales(materiales);

    mostrarInventario();

    if (typeof actualizarSelectMateriales === "function") {
        actualizarSelectMateriales();
    }

    if (typeof actualizarDashboard === "function") {
        actualizarDashboard();
    }

    alert("Material eliminado correctamente.");
}


// Actualizar selector de materiales
function actualizarSelectMateriales() {

    const selector = document.getElementById("materialMovimiento");

    if (!selector) return;

    const materiales = obtenerMateriales();

    selector.innerHTML = '<option value="">Seleccionar material</option>';

    materiales.forEach(material => {

        selector.innerHTML += `
            <option value="${material.id}">
                ${material.codigo} - ${material.nombre}
            </option>
        `;
    });
}
