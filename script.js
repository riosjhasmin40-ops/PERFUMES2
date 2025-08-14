// Función principal para mostrar los perfumes
function mostrarPerfumes() {
  const categoriaSeleccionada = document.getElementById("categoria").value;
  const cliente = document.getElementById("cliente").value;
  const cards = document.querySelectorAll(".card"); // Corregido a ".card" en lugar de ".cards"

  cards.forEach(card => {
    const categoria = card.getAttribute("data-categoria"); // Corregido 'car' por 'card'
    const precio = parseFloat(card.getAttribute("data-precio"));
    const stock = parseInt(card.getAttribute("data-stock"));

    if (categoriaSeleccionada === "todos" || categoria === categoriaSeleccionada) {
      card.style.display = "block";

      // Aplicar descuento si el cliente es premium
      let precioFinal = precio;
      if (cliente === "premium") {
        precioFinal = precio * 0.9;
      }

      // Mostrar el precio actualizado
      card.querySelector(".precio").textContent = `Precio: $${precioFinal.toFixed(2)}`;

      // Mostrar mensaje de stock
      actualizarStockInfo(card, stock);
    } else {
      card.style.display = "none";
    }
  });
}

// Función para actualizar el mensaje y estilo del stock en la tarjeta
function actualizarStockInfo(card, stock) {
  const stockInfo = card.querySelector(".stock-info");

  if (stock === 0) {
    stockInfo.textContent = "AGOTADO";
    stockInfo.classList.add("stock-bajo");
    stockInfo.style.color = "red";
  } else if (stock <= 3) {
    stockInfo.textContent = "¡POCAS UNIDADES!";
    stockInfo.classList.add("stock-bajo");
    stockInfo.style.color = "orange";
  } else {
    stockInfo.textContent = "¡STOCK LLENO!";
    stockInfo.classList.add("stock-bajo");
    stockInfo.style.color = "green";
  }
}

// Función para cambiar el stock con los botones + y -
function cambiarStock(boton, cambio) {
  const card = boton.closest(".card");
  let stock = parseInt(card.getAttribute("data-stock"));

  stock += cambio;
  if (stock < 0) stock = 0;

  card.setAttribute("data-stock", stock);

  // Volver a mostrar los perfumes actualizados
  mostrarPerfumes();
}

// Ejecutar la función mostrarPerfumes cuando cargue la página
window.onload = mostrarPerfumes;