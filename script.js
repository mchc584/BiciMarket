// BiciMarket: catálogo, filtros, publicación y componentes Bootstrap.

// Catálogo inicial de ejemplo. Las publicaciones nuevas se guardan en localStorage.
const bicicletasIniciales = [
  {
    id: 1, nombre: "Trek Marlin 7", tipo: "Montaña", estado: "Nueva",
    precio: 18999, ubicacion: "Ciudad de México",
    imagen: "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?auto=format&fit=crop&w=900&q=80",
    descripcion: "Bicicleta de montaña ideal para rutas y terrenos variados."
  },
  {
    id: 2, nombre: "Specialized Allez", tipo: "Ruta", estado: "Usada",
    precio: 14500, ubicacion: "Naucalpan, Estado de México",
    imagen: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=900&q=80",
    descripcion: "Bicicleta ligera para entrenamientos y recorridos en carretera."
  },
  {
    id: 3, nombre: "Giant Escape 3", tipo: "Urbana", estado: "Nueva",
    precio: 9200, ubicacion: "Tlalnepantla, Estado de México",
    imagen: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=900&q=80",
    descripcion: "Cómoda y práctica para moverte todos los días por la ciudad."
  },
  {
    id: 4, nombre: "Cannondale Trail 5", tipo: "Montaña", estado: "Usada",
    precio: 11800, ubicacion: "Querétaro, Querétaro",
    imagen: "https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=900&q=80",
    descripcion: "Bicicleta versátil para senderos y paseos de fin de semana."
  },
  {
    id: 5, nombre: "Specialized Turbo", tipo: "Eléctrica", estado: "Nueva",
    precio: 28900, ubicacion: "Guadalajara, Jalisco",
    imagen: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=80",
    descripcion: "Asistencia eléctrica para recorrer distancias con mayor comodidad."
  },
  {
    id: 6, nombre: "BMX Freestyle", tipo: "BMX", estado: "Usada",
    precio: 4200, ubicacion: "Puebla, Puebla",
    imagen: "https://images.unsplash.com/photo-1544191696-15693072a9d8?auto=format&fit=crop&w=900&q=80",
    descripcion: "BMX resistente para practicar trucos y disfrutar el skatepark."
  }
];

const imagenPredeterminada = "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=900&q=80";
let bicicletas = cargarBicicletas();

const contenedor = document.getElementById("contenedorBicicletas");
const campoBuscar = document.getElementById("buscar");
const filtroTipo = document.getElementById("filtroTipo");
const filtroEstado = document.getElementById("filtroEstado");
const filtroPrecio = document.getElementById("filtroPrecio");
const sinResultados = document.getElementById("sinResultados");

function cargarBicicletas() {
  const guardadas = localStorage.getItem("bicimarket-bicicletas");
  return guardadas ? JSON.parse(guardadas) : [...bicicletasIniciales];
}

function guardarBicicletas() {
  localStorage.setItem("bicimarket-bicicletas", JSON.stringify(bicicletas));
}

function formatoPrecio(precio) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency", currency: "MXN", maximumFractionDigits: 0
  }).format(precio);
}

function mostrarBicicletas(lista = bicicletas) {
  contenedor.innerHTML = "";

  lista.forEach((bici) => {
    const columna = document.createElement("div");
    columna.className = "col-sm-6 col-lg-4";
    const condicionClase = bici.estado === "Nueva" ? "condition-new" : "condition-used";

    columna.innerHTML = `
      <article class="bike-card">
        <img class="bike-image" src="${escaparHTML(bici.imagen || imagenPredeterminada)}"
             alt="${escaparHTML(bici.nombre)}"
             onerror="this.src='${imagenPredeterminada}'">
        <div class="bike-card-body">
          <div class="bike-topline">
            <span class="condition-badge ${condicionClase}">${escaparHTML(bici.estado)}</span>
            <span class="bike-category">${escaparHTML(bici.tipo)}</span>
          </div>
          <h3>${escaparHTML(bici.nombre)}</h3>
          <div class="bike-location">⌖ ${escaparHTML(bici.ubicacion)}</div>
          <div class="bike-price">${formatoPrecio(Number(bici.precio))}</div>
          <div class="bike-actions">
            <button class="btn btn-dark" data-detalle="${bici.id}"
              data-bs-toggle="tooltip" data-bs-placement="top" title="Ver información de la bicicleta">
              Ver detalles
            </button>
            <button class="btn btn-outline-dark" data-contactar="${bici.id}"
              data-bs-toggle="tooltip" data-bs-placement="top" title="Mostrar datos para contactar">
              Contactar
            </button>
          </div>
        </div>
      </article>`;
    contenedor.appendChild(columna);
  });

  document.getElementById("resultados").textContent = lista.length;
  document.getElementById("totalBicis").textContent = bicicletas.length;
  sinResultados.classList.toggle("d-none", lista.length !== 0);

  // Los tooltips se vuelven a inicializar porque las tarjetas se generan dinámicamente.
  document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((elemento) => {
    bootstrap.Tooltip.getOrCreateInstance(elemento);
  });
}

function escaparHTML(valor) {
  return String(valor).replace(/[&<>"']/g, (caracter) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[caracter]));
}

function aplicarFiltros() {
  const texto = campoBuscar.value.trim().toLowerCase();
  const tipo = filtroTipo.value;
  const estado = filtroEstado.value;
  const precioMaximo = Number(filtroPrecio.value) || Infinity;

  const filtradas = bicicletas.filter((bici) => {
    const coincideTexto = `${bici.nombre} ${bici.tipo} ${bici.ubicacion}`.toLowerCase().includes(texto);
    return coincideTexto &&
      (!tipo || bici.tipo === tipo) &&
      (!estado || bici.estado === estado) &&
      Number(bici.precio) <= precioMaximo;
  });
  mostrarBicicletas(filtradas);
}

[campoBuscar, filtroTipo, filtroEstado, filtroPrecio].forEach((elemento) => {
  elemento.addEventListener("input", aplicarFiltros);
  elemento.addEventListener("change", aplicarFiltros);
});

document.getElementById("limpiarFiltros").addEventListener("click", () => {
  campoBuscar.value = "";
  filtroTipo.value = "";
  filtroEstado.value = "";
  filtroPrecio.value = "";
  mostrarBicicletas();
});

function mostrarToast(mensaje) {
  document.getElementById("textoToast").textContent = mensaje;
  bootstrap.Toast.getOrCreateInstance(document.getElementById("toastMensaje"), {
    delay: 3500
  }).show();
}

// Delegación de eventos para botones de las tarjetas.
contenedor.addEventListener("click", (evento) => {
  const botonDetalle = evento.target.closest("[data-detalle]");
  const botonContacto = evento.target.closest("[data-contactar]");

  if (botonDetalle) {
    const bici = bicicletas.find((item) => item.id === Number(botonDetalle.dataset.detalle));
    if (!bici) return;

    document.getElementById("detalleContenido").innerHTML = `
      <div class="modal-header border-0 pb-0">
        <span class="condition-badge ${bici.estado === "Nueva" ? "condition-new" : "condition-used"}">${escaparHTML(bici.estado)}</span>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button>
      </div>
      <div class="modal-body pt-2">
        <img src="${escaparHTML(bici.imagen || imagenPredeterminada)}" alt="${escaparHTML(bici.nombre)}"
             class="w-100 rounded-4 mb-3" style="height:220px;object-fit:cover"
             onerror="this.src='${imagenPredeterminada}'">
        <span class="eyebrow">${escaparHTML(bici.tipo)}</span>
        <h2 class="fs-3 fw-bold">${escaparHTML(bici.nombre)}</h2>
        <p class="text-secondary">${escaparHTML(bici.descripcion || "Consulta con el vendedor para conocer más detalles.")}</p>
        <p class="mb-1">Ubicación: ${escaparHTML(bici.ubicacion)}</p>
        <p class="fs-4 fw-bold">${formatoPrecio(Number(bici.precio))}</p>
      </div>
      <div class="modal-footer border-0">
        <button class="btn btn-lime" data-bs-dismiss="modal">Cerrar</button>
      </div>`;
    bootstrap.Modal.getOrCreateInstance(document.getElementById("modalDetalle")).show();
  }

  if (botonContacto) {
    const bici = bicicletas.find((item) => item.id === Number(botonContacto.dataset.contactar));
    if (bici) mostrarToast(`Interés registrado por: ${bici.nombre}. En una versión conectada se mostrarían los datos del vendedor.`);
  }
});

// Formulario para agregar una bicicleta.
document.getElementById("formPublicar").addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nombre = document.getElementById("nombreBici").value.trim();
  const tipo = document.getElementById("tipoBici").value;
  const estado = document.getElementById("estadoBici").value;
  const precio = Number(document.getElementById("precioBici").value);
  const ubicacion = document.getElementById("ubicacionBici").value.trim();
  const imagen = document.getElementById("imagenBici").value.trim();

  if (!nombre || !tipo || !estado || !precio || precio <= 0 || !ubicacion) {
    mostrarToast("Completa todos los campos obligatorios con información válida.");
    return;
  }

  const nuevaBicicleta = {
    id: Date.now(),
    nombre, tipo, estado, precio, ubicacion,
    imagen: imagen || imagenPredeterminada,
    descripcion: "Publicación agregada por un usuario de BiciMarket."
  };

  bicicletas.unshift(nuevaBicicleta);
  guardarBicicletas();
  mostrarBicicletas();
  document.getElementById("formPublicar").reset();

  bootstrap.Modal.getOrCreateInstance(document.getElementById("modalPublicar")).hide();
  mostrarToast("¡Tu bicicleta se agregó correctamente al catálogo!");
});

// Inicialización de Popovers y catálogo.
document.querySelectorAll('[data-bs-toggle="popover"]').forEach((elemento) => {
  bootstrap.Popover.getOrCreateInstance(elemento);
});

mostrarBicicletas();

// NOTA: el catálogo funciona con datos de ejemplo y localStorage.
// Para conectar una API REST real, reemplaza cargarBicicletas/guardarBicicletas
// por fetch() a tus endpoints GET /bicicletas y POST /bicicletas.
