document.addEventListener("DOMContentLoaded", function () {
  cargarCarrito();
  actualizarTotal();
});


function cargarCarrito() {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  const tbody = document.getElementById("carrito-body");
  tbody.innerHTML = "";

  carrito.forEach((producto, index) => {
    const fila = document.createElement("tr");

    fila.innerHTML = `
      <td>${producto.nombre}</td>
      <td>$${producto.precio}</td>
      <td>
        <div class="cantidad-container">
          <button onclick="cambiarCantidad(${index}, -1)">−</button>
          <span>${producto.cantidad}</span>
          <button onclick="cambiarCantidad(${index}, 1)">+</button>
        </div>
      </td>
      <td>$${producto.precio * producto.cantidad}</td>
      <td><button onclick="eliminarProducto(${index})"><i class="fas fa-trash"></i></button></td>
    `;

    tbody.appendChild(fila);
  });

  actualizarTotal();
}


function cambiarCantidad(index, cambio) {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  carrito[index].cantidad += cambio;
  if (carrito[index].cantidad < 1) carrito[index].cantidad = 1;
  localStorage.setItem("carrito", JSON.stringify(carrito));
  cargarCarrito();
}


function eliminarProducto(index) {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  carrito.splice(index, 1);
  localStorage.setItem("carrito", JSON.stringify(carrito));
  cargarCarrito();
}


function vaciarCarrito() {
  localStorage.removeItem("carrito");
  cargarCarrito();
}


function actualizarTotal() {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  let total = 0;
  carrito.forEach(producto => {
    total += producto.precio * producto.cantidad;
  });
  document.getElementById("total").textContent = `$${total}`;
}


function mostrarOpcionesPago() {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  if (carrito.length === 0) {
    alert("Tu carrito está vacío.");
    return;
  }
  document.getElementById("modal-pago").style.display = "flex";
}


function cerrarModalPago() {
  document.getElementById("modal-pago").style.display = "none";
}


function abrirNequi() {
  cerrarModalPago();
  mostrarPopupConfirmacion();
}


function abrirBancolombia() {
  cerrarModalPago();
  mostrarPopupConfirmacion();
}

// Confirmación pop-up
function mostrarPopupConfirmacion() {
  const popup = document.getElementById("popup-confirmacion");
  popup.style.display = "block";
  setTimeout(() => {
    popup.style.display = "none";
    vaciarCarrito();
  }, 3000);
}
