const catalogo = document.getElementById("catalogo");

fetch("products.json")
  .then(res => res.json())
  .then(data => mostrarProductos(data))
  .catch(error => console.error("Error:", error));

function mostrarProductos(productos) {
  productos.forEach(producto => {

    const card = document.createElement("div");
    card.classList.add("card");

    const img = document.createElement("img");
    img.src = `https://picsum.photos/300/200?random=${producto.id}`;

    const nombre = document.createElement("h2");
    nombre.textContent = producto.nombre;

    const desc = document.createElement("p");
    desc.textContent = producto.descripcion;

    const precio = document.createElement("p");
    precio.textContent = `$${producto.precio}`;

    // Botón carrito
    const btnCarrito = document.createElement("button");
    btnCarrito.textContent = "Agregar al Carrito";

    btnCarrito.addEventListener("click", () => {
      btnCarrito.textContent = "Agregado ✅";
      btnCarrito.disabled = true;
    });

    // Botón reseñas
    const btnReseñas = document.createElement("button");
    btnReseñas.textContent = "Ver reseñas";

    const contReseñas = document.createElement("div");
    contReseñas.classList.add("reseñas");
    contReseñas.style.display = "none";

    producto.reseñas.forEach(r => {
      const p = document.createElement("p");
      p.textContent = `${r.usuario}: ${r.texto} (${r.fecha})`;
      contReseñas.appendChild(p);
    });

    btnReseñas.addEventListener("click", () => {
      if (contReseñas.style.display === "none") {
        contReseñas.style.display = "block";
        btnReseñas.textContent = "Ocultar reseñas";
      } else {
        contReseñas.style.display = "none";
        btnReseñas.textContent = "Ver reseñas";
      }
    });

    // Construcción de la tarjeta
    card.appendChild(img);
    card.appendChild(nombre);
    card.appendChild(desc);
    card.appendChild(precio);
    card.appendChild(btnCarrito);
    card.appendChild(btnReseñas);
    card.appendChild(contReseñas);

    catalogo.appendChild(card);
  });
}