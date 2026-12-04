window.addEventListener("load", () => {
  const nombre = localStorage.getItem("nombreCliente");

  const params = new URLSearchParams(window.location.search);

  let tipo = params.get("tipo");

  cargarProductos(tipo, 1);

  const botonAnterior = document.getElementById("anterior");
  const botonSiguiente = document.getElementById("siguiente");

  botonAnterior.addEventListener("click", () => {
    if (paginaActual > 1) {
      cargarProductos(filtroActual, paginaActual - 1);
    }
  });

  botonSiguiente.addEventListener("click", () => {
    if (paginaActual < totalPaginas) {
      cargarProductos(filtroActual, paginaActual + 1);
    }
  });
});

let paginaActual = 1;
let totalPaginas = 0;
let filtroActual = null;

async function cargarProductos(tipo, pagina = 1) {
  try {
    let url = `http://localhost:3000/productos?pagina=${pagina}`;

    if (tipo) {
      url = url + `&tipo=${tipo}`;
    }

    const respuesta = await fetch(url);

    if (!respuesta.ok) {
      throw new Error("Error al cargar los productos");
    }

    const resultado = await respuesta.json();

    // GUARDAR LOS PRODUCTOS PARA EL CARRITO
    const productos = resultado.productos;

    window.productosDisponibles = productos;

    // ACTUALIZAR DATOS DE PAGINACION
    paginaActual = resultado.paginaActual;
    totalPaginas = resultado.totalPaginas;
    filtroActual = tipo;

    const contenedor = document.getElementById("listaProductos");

    contenedor.innerHTML = "";

    productos.forEach((p) => {
      contenedor.innerHTML += `
        <div class="card" style="width: 18rem;">
          <img src="${p.imagen}" class="card-img-top" alt="${p.nombre}">

          <div class="card-body">
            <h5 class="card-title">${p.nombre}</h5>
            <p class="card-text">${p.descripcion || ""}</p>
            <p class="card-text">Precio: $${p.precio}</p>
            <p class="card-text">Stock: ${p.stock}</p>

            <button
              class="btn btn-success w-100"
              onclick="agregarAlCarrito(${p.id})"
              style="background-color: #2D4F44; letter-spacing: 1px; font-size: 0.9rem; font-weight: 600;"
            >
              Agregar al carrito
            </button>
          </div>
        </div>`;
    });

    actualizarBotones(tipo);
    actualizarPaginacion(resultado);
  } catch (error) {
    console.log(error);
    mostrarToast("Error al cargar los productos", "#b94a48");
  }
}

function actualizarBotones(tipo) {
  const botonVelas = document.getElementById("botonVelas");
  const botonFlores = document.getElementById("botonFlores");

  botonVelas.disabled = false;
  botonFlores.disabled = false;

  if (tipo === "velas") {
    botonVelas.disabled = true;
  } else if (tipo === "flores") {
    botonFlores.disabled = true;
  }
}

function actualizarPaginacion(resultado) {
  const botonAnterior = document.getElementById("anterior");
  const botonSiguiente = document.getElementById("siguiente");
  const textoPagina = document.getElementById("paginaActual");

  botonAnterior.disabled = !resultado.previous;
  botonSiguiente.disabled = !resultado.next;

  if (resultado.totalPaginas === 0) {
    textoPagina.textContent = "No hay productos";
  } else {
    textoPagina.textContent =
      "Página " + resultado.paginaActual + " de " + resultado.totalPaginas;
  }
}

function agregarAlCarrito(id) {
  const producto = window.productosDisponibles.find((p) => p.id === id);

  if (!producto) {
    mostrarToast("Producto no encontrado", "#b94a48");
    return;
  }

  const carritoGuardado = localStorage.getItem("carrito");

  let carrito = [];

  if (carritoGuardado) {
    carrito = JSON.parse(carritoGuardado);
  }

  const productoEnCarrito = carrito.find((p) => p.id === id);

  if (productoEnCarrito) {
    if (productoEnCarrito.cantidad < producto.stock) {
      productoEnCarrito.cantidad++;
    } else {
      mostrarToast("No hay suficiente stock disponible", "#b94a48");
      return;
    }
  } else {
    carrito.push({
      id: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      imagen: producto.imagen,
      stock: producto.stock,
      cantidad: 1,
    });
  }

  localStorage.setItem("carrito", JSON.stringify(carrito));

  mostrarToast("¡Producto agregado al carrito!", "#8da783");
}

function mostrarToast(mensaje, color) {
  Toastify({
    text: mensaje,
    duration: 5000,
    close: true,
    gravity: "top",
    position: "right",
    stopOnFocus: true,
    style: {
      background: color,
    },
  }).showToast();
}
