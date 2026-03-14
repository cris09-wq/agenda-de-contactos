const form = document.getElementById("contactForm");
const contactsContainer = document.getElementById("contactsContainer");
let contactos = JSON.parse(localStorage.getItem("contactos")) || [];
let editId = null;

// RENDERIZAR (LECTURA)
function mostrarContactos(datos = contactos) {
    contactsContainer.innerHTML = "";
    datos.forEach(c => {
        const card = document.createElement("div");
        card.className = "contact-card";
        card.innerHTML = `
            <strong>${c.nombre}</strong> <span style="font-size:0.8em; color:gray">(${c.categoria})</span>
            <div style="margin-top:5px">📞 ${c.telefono}</div>
            <div style="font-size:0.9em; color:#555">✉️ ${c.correo}</div>
            <button class="btn-edit" onclick="prepararEdicion(${c.id})">Editar</button>
            <button class="btn-delete" onclick="eliminarContacto(${c.id})">Borrar</button>
        `;
        contactsContainer.appendChild(card);
    });
}

// GUARDAR / ACTUALIZAR
form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    // Validación básica
    if(isNaN(document.getElementById("phone").value)) {
        alert("El teléfono debe ser numérico");
        return;
    }

    const nuevoContacto = {
        id: editId || Date.now(),
        nombre: document.getElementById("name").value.trim(),
        telefono: document.getElementById("phone").value.trim(),
        correo: document.getElementById("email").value.trim(),
        categoria: document.getElementById("category").value
    };

    if (editId) {
        contactos = contactos.map(c => c.id === editId ? nuevoContacto : c);
        editId = null;
        form.querySelector("button").textContent = "Agregar Contacto";
    } else {
        contactos.push(nuevoContacto);
    }

    localStorage.setItem("contactos", JSON.stringify(contactos));
    form.reset();
    mostrarContactos();
});

// ELIMINAR
function eliminarContacto(id) {
    if(confirm("¿Eliminar este contacto?")) {
        contactos = contactos.filter(c => c.id !== id);
        localStorage.setItem("contactos", JSON.stringify(contactos));
        mostrarContactos();
    }
}

// EDITAR
function prepararEdicion(id) {
    const c = contactos.find(contacto => contacto.id === id);
    document.getElementById("name").value = c.nombre;
    document.getElementById("phone").value = c.telefono;
    document.getElementById("email").value = c.correo;
    document.getElementById("category").value = c.categoria;
    editId = id;
    form.querySelector("button").textContent = "Guardar Cambios";
}
 
function filtrarPorCategoria() {
    const categoriaSeleccionada = document.getElementById("filterCategory").value;
    
    if (categoriaSeleccionada === "Todos") {
        mostrarContactos(contactos); // Muestra el array completo
    } else {
        const contactosFiltrados = contactos.filter(c => c.categoria === categoriaSeleccionada);
        mostrarContactos(contactosFiltrados); // Muestra solo los filtrados
    }
}
// INICIO
mostrarContactos();