// 1. FUNCIÓN PARA CARGAR LA TABLA
async function cargarTabla() {
    try {
        const res = await fetch('/api/bicitaxis');
        const datos = await res.json();
        const tbody = document.getElementById('tabla-bicitaxis');
        tbody.innerHTML = ''; 

datos.forEach((bici, index) => {
    const bgClass = (index % 2 !== 0) ? 'bg-surface-container-low/30' : '';
    let colorFondo = 'bg-outline-variant'; 
    let colorTexto = 'text-on-surface-variant'; 

    const estadoLimpio = (bici.estado || '').toUpperCase().trim();

    if (estadoLimpio === 'ACTIVO') {
        colorFondo = 'bg-on-tertiary-container';
        colorTexto = 'text-white';
    } else if (estadoLimpio === 'EN SERVICIO') {
        colorFondo = 'bg-surface-tint';
        colorTexto = 'text-white';
    } else if (estadoLimpio === 'EN TALLER') {
        colorFondo = 'bg-secondary-container';
        colorTexto = 'text-on-secondary-fixed';
    } else if (estadoLimpio === 'ALERTA') {
        colorFondo = 'bg-error';
        colorTexto = 'text-white';
    } else if (estadoLimpio === 'INACTIVO') {
        colorFondo = 'bg-inverse-surface';
        colorTexto = 'text-inverse-on-surface';
    }

tbody.innerHTML += `
    <tr class="${bgClass} border-b border-outline-variant hover:bg-surface-container-low transition-colors">
        <td class="px-lg py-md font-data-tabular text-primary border-r border-outline-variant">${bici.numero_unidad}</td>
        <td class="px-lg py-md flex items-center gap-md">
            <span class="font-bold">${bici.codigo_operador}</span>
        </td>
        <td class="px-lg py-md text-on-surface-variant">${bici.nombre_chofer || '-'}</td>
        <td class="px-lg py-md font-data-tabular">${bici.zona_patrullaje}</td>
        
        <td class="px-lg py-md">
            <span class="inline-flex items-center px-md py-xs rounded text-[11px] font-black uppercase tracking-wider ${colorFondo} ${colorTexto}">
                ${bici.estado}
            </span>
        </td>
        
        <td class="px-lg py-md text-on-surface-variant/70">-</td>
        <td class="px-lg py-md text-right">
            <div class="flex flex-col gap-xs items-end">
                <button onclick="prepararEdicion(${bici.id}, '${bici.numero_unidad}', '${bici.codigo_operador}', '${bici.nombre_chofer || ''}', '${bici.zona_patrullaje}', '${bici.estado}')" 
                        class="text-xs text-primary hover:bg-primary/10 px-sm py-xs rounded font-semibold">Editar</button>
                <button onclick="confirmarEliminar(${bici.id}, '${bici.numero_unidad}')" 
                        class="text-xs text-red-600 hover:bg-red-50 px-sm py-xs rounded font-semibold">Eliminar</button>
            </div>
        </td>
    </tr>
`;
});

    } catch (err) {
        console.error('Error al cargar datos:', err);
    }
}

// 2. EJECUCIÓN INICIAL
document.addEventListener('DOMContentLoaded', cargarTabla);

// 3. LOGICA DE EDICIÓN
let idEdicion = null; 

function prepararEdicion(id, num, op, chofer, zona, est) {
    idEdicion = id;
    const form = document.getElementById('form-agregar');
    form.numero_unidad.value = num;
    form.codigo_operador.value = op;
    form.nombre_chofer.value = chofer; 
    form.zona_patrullaje.value = zona;
    form.estado.value = est;
    document.getElementById('modal-agregar').classList.remove('hidden');
}

function cerrarModal() {
    idEdicion = null;
    document.getElementById('form-agregar').reset();
    document.getElementById('modal-agregar').classList.add('hidden');
}

// 4. ENVÍO DE FORMULARIO (CREAR O EDITAR)
document.getElementById('form-agregar').onsubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    const url = idEdicion ? `/api/bicitaxis/${idEdicion}` : '/api/bicitaxis';
    const method = idEdicion ? 'PUT' : 'POST';

    try {
        const response = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if (!response.ok) throw new Error('Error en el servidor');

        cerrarModal();
        cargarTabla(); 
    } catch (err) {
        alert("No se pudo guardar: " + err.message);
        console.error(err);
    }
};

// 5. FUNCIÓN PARA ELIMINAR CON CONFIRMACIÓN
async function confirmarEliminar(id, numeroUnidad) {
    // Alerta nativa de confirmación (Aceptar/Cancelar)
    const seguro = confirm(`¿Estás seguro de que deseas eliminar la unidad ${numeroUnidad}?`);
    
    if (seguro) {
        try {
            const response = await fetch(`/api/bicitaxis/${id}`, {
                method: 'DELETE'
            });

            if (!response.ok) throw new Error('No se pudo eliminar en el servidor');

            // Refresca la tabla automáticamente sin recargar la página
            cargarTabla();
        } catch (err) {
            alert("Error al eliminar: " + err.message);
            console.error(err);
        }
    }
}

// 6. FILTROS
const contenedorFiltros = document.getElementById('contenedor-filtros');
if (contenedorFiltros) {
    contenedorFiltros.addEventListener('click', (e) => {
        if (e.target.tagName !== 'BUTTON') return;

        const filtro = e.target.innerText.toUpperCase().trim();
        const filas = document.querySelectorAll('#tabla-bicitaxis tr');

        filas.forEach(fila => {
            const spanEstado = fila.querySelector('td:nth-child(5) span');
            const estadoFila = spanEstado ? spanEstado.innerText.toUpperCase().trim() : '';
            fila.style.display = (filtro === 'TODOS' || estadoFila === filtro) ? '' : 'none';
        });
    });
}
// Botón abrir modal
const btnAbrirModal = document.querySelector('button.bg-primary');
if (btnAbrirModal) {
    btnAbrirModal.onclick = () => {
        idEdicion = null; 
        document.getElementById('form-agregar').reset();
        document.getElementById('modal-agregar').classList.remove('hidden');
    };
}