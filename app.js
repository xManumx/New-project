const inventario = [
  {
    nombre: "Arroz premium 500 g",
    codigo: "ALM-101",
    categoria: "Alimentos",
    ubicacion: "Bodega principal",
    stock: 120,
    costo: 3200,
    descripcion: "Empaque sellado para venta al detal"
  },
  {
    nombre: "Aceite vegetal 1 L",
    codigo: "ALM-208",
    categoria: "Alimentos",
    ubicacion: "Bodega principal",
    stock: 14,
    costo: 8900,
    descripcion: "Rotación media de fin de semana"
  },
  {
    nombre: "Jabón líquido 900 ml",
    codigo: "LMP-091",
    categoria: "Limpieza",
    ubicacion: "Estante B",
    stock: 8,
    costo: 12600,
    descripcion: "Producto con reposición pendiente"
  },
  {
    nombre: "Bolsa ecológica mediana",
    codigo: "EMP-330",
    categoria: "Empaque",
    ubicacion: "Caja auxiliar",
    stock: 260,
    costo: 700,
    descripcion: "Uso frecuente en ventas mostrador"
  },
  {
    nombre: "Gaseosa cola 400 ml",
    codigo: "BEB-045",
    categoria: "Bebidas",
    ubicacion: "Nevera 1",
    stock: 0,
    costo: 2500,
    descripcion: "Sin existencias desde ayer"
  },
  {
    nombre: "Agua mineral 600 ml",
    codigo: "BEB-010",
    categoria: "Bebidas",
    ubicacion: "Nevera 1",
    stock: 36,
    costo: 1800,
    descripcion: "Alta rotación al mediodía"
  },
  {
    nombre: "Papel higiénico x4",
    codigo: "HOG-515",
    categoria: "Hogar",
    ubicacion: "Estante C",
    stock: 19,
    costo: 6400,
    descripcion: "Margen estable para venta directa"
  },
  {
    nombre: "Detergente en polvo 1 kg",
    codigo: "LMP-102",
    categoria: "Limpieza",
    ubicacion: "Estante B",
    stock: 5,
    costo: 11400,
    descripcion: "Se recomienda compra esta semana"
  }
];

const tablaInventario = document.getElementById("tablaInventario");
const listaAlertas = document.getElementById("listaAlertas");
const totalProductos = document.getElementById("totalProductos");
const stockBajo = document.getElementById("stockBajo");
const valorInventario = document.getElementById("valorInventario");
const filtroCategoria = document.getElementById("filtroCategoria");
const filtroEstado = document.getElementById("filtroEstado");
const filtroUbicacion = document.getElementById("filtroUbicacion");
const filtroTexto = document.getElementById("filtroTexto");
const limpiarFiltros = document.getElementById("limpiarFiltros");
const buscadorPrincipal = document.getElementById("busqueda");
const nuevoProducto = document.getElementById("nuevoProducto");
const fechaActual = document.getElementById("fechaActual");
const horaActual = document.getElementById("horaActual");

function obtenerEstado(stock) {
  if (stock === 0) {
    return "agotado";
  }

  if (stock <= 15) {
    return "bajo";
  }

  return "ok";
}

function formatearMoneda(valor) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  }).format(valor);
}

function capitalizarEstado(estado) {
  if (estado === "ok") {
    return "Disponible";
  }

  if (estado === "bajo") {
    return "Stock bajo";
  }

  return "Agotado";
}

function llenarOpciones() {
  const categorias = [...new Set(inventario.map((item) => item.categoria))];
  const ubicaciones = [...new Set(inventario.map((item) => item.ubicacion))];

  categorias.forEach((categoria) => {
    const option = document.createElement("option");
    option.value = categoria;
    option.textContent = categoria;
    filtroCategoria.appendChild(option);
  });

  ubicaciones.forEach((ubicacion) => {
    const option = document.createElement("option");
    option.value = ubicacion;
    option.textContent = ubicacion;
    filtroUbicacion.appendChild(option);
  });
}

function obtenerInventarioFiltrado() {
  const categoria = filtroCategoria.value;
  const estado = filtroEstado.value;
  const ubicacion = filtroUbicacion.value;
  const texto = `${filtroTexto.value} ${buscadorPrincipal.value}`.trim().toLowerCase();

  return inventario.filter((producto) => {
    const coincideCategoria = categoria === "todos" || producto.categoria === categoria;
    const coincideUbicacion = ubicacion === "todos" || producto.ubicacion === ubicacion;
    const estadoProducto = obtenerEstado(producto.stock);
    const coincideEstado = estado === "todos" || estadoProducto === estado;
    const coincideTexto =
      texto.length === 0 ||
      producto.nombre.toLowerCase().includes(texto) ||
      producto.codigo.toLowerCase().includes(texto) ||
      producto.categoria.toLowerCase().includes(texto);

    return coincideCategoria && coincideUbicacion && coincideEstado && coincideTexto;
  });
}

function renderTabla() {
  const productos = obtenerInventarioFiltrado();

  tablaInventario.innerHTML = "";

  if (productos.length === 0) {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td colspan="7">
        <div class="product-cell">
          <strong>No se encontraron productos</strong>
          <span>Ajusta los filtros para ver otras referencias.</span>
        </div>
      </td>
    `;
    tablaInventario.appendChild(fila);
    return;
  }

  productos.forEach((producto) => {
    const estado = obtenerEstado(producto.stock);
    const fila = document.createElement("tr");

    fila.innerHTML = `
      <td>
        <div class="product-cell">
          <strong>${producto.nombre}</strong>
          <span>${producto.descripcion}</span>
        </div>
      </td>
      <td>${producto.codigo}</td>
      <td>${producto.categoria}</td>
      <td>${producto.ubicacion}</td>
      <td>${producto.stock}</td>
      <td>${formatearMoneda(producto.costo)}</td>
      <td><span class="status-pill ${estado}">${capitalizarEstado(estado)}</span></td>
    `;

    tablaInventario.appendChild(fila);
  });
}

function renderAlertas() {
  const alertas = inventario
    .filter((producto) => producto.stock <= 15)
    .sort((a, b) => a.stock - b.stock);

  listaAlertas.innerHTML = "";

  alertas.forEach((producto) => {
    const estado = obtenerEstado(producto.stock);
    const item = document.createElement("li");
    item.className = `alert-item ${estado === "agotado" ? "empty" : "low"}`;
    item.innerHTML = `
      <strong>${producto.nombre}</strong>
      <span>${producto.stock === 0 ? "Sin existencias" : `Quedan ${producto.stock} unidades`} en ${producto.ubicacion}</span>
    `;
    listaAlertas.appendChild(item);
  });
}

function renderResumen() {
  totalProductos.textContent = inventario.length;
  stockBajo.textContent = inventario.filter((producto) => producto.stock <= 15).length;

  const total = inventario.reduce((acumulado, producto) => {
    return acumulado + producto.stock * producto.costo;
  }, 0);

  valorInventario.textContent = formatearMoneda(total);
}

function limpiarTodo() {
  filtroCategoria.value = "todos";
  filtroEstado.value = "todos";
  filtroUbicacion.value = "todos";
  filtroTexto.value = "";
  buscadorPrincipal.value = "";
  renderTabla();
}

function actualizarReloj() {
  const ahora = new Date();
  fechaActual.textContent = ahora.toLocaleDateString("es-CO");
  horaActual.textContent = ahora.toLocaleTimeString("es-CO", {
    hour: "2-digit",
    minute: "2-digit"
  });
}

function notificarRegistro() {
  const nombre = window.prompt("Ingrese el nombre del nuevo producto:");

  if (!nombre) {
    return;
  }

  const nuevo = {
    nombre,
    codigo: `NVO-${String(inventario.length + 1).padStart(3, "0")}`,
    categoria: "General",
    ubicacion: "Bodega principal",
    stock: 10,
    costo: 5000,
    descripcion: "Registro local pendiente de edición"
  };

  inventario.unshift(nuevo);

  if (![...filtroCategoria.options].some((option) => option.value === "General")) {
    const categoria = document.createElement("option");
    categoria.value = "General";
    categoria.textContent = "General";
    filtroCategoria.appendChild(categoria);
  }

  renderResumen();
  renderAlertas();
  renderTabla();
}

[
  filtroCategoria,
  filtroEstado,
  filtroUbicacion,
  filtroTexto,
  buscadorPrincipal
].forEach((elemento) => {
  elemento.addEventListener("input", renderTabla);
  elemento.addEventListener("change", renderTabla);
});

limpiarFiltros.addEventListener("click", limpiarTodo);
nuevoProducto.addEventListener("click", notificarRegistro);

llenarOpciones();
renderResumen();
renderAlertas();
renderTabla();
actualizarReloj();
setInterval(actualizarReloj, 60000);
