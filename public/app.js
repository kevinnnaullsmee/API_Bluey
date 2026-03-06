async function buscarPersonaje() {
  const nombre = document.getElementById("buscar").value;
  const contenedor = document.getElementById("resultado");

  contenedor.innerHTML = "Buscando...";

  try {
    const respuesta = await fetch(`http://localhost:3000/buscar/${nombre}`);

    if (!respuesta.ok) {
      contenedor.innerHTML = "<p>Personaje no encontrado</p>";
      return;
    }

    const datos = await respuesta.json();

    contenedor.innerHTML = "";

    datos.forEach((p) => {
      contenedor.innerHTML += `
        <div class="tarjeta">
          <h2>${p.nombre}</h2>
          <img src="http://localhost:3000${p.imagen}">
          <p><b>Edad:</b> ${p.edad}</p>
          <p><b>Raza:</b> ${p.raza}</p>
        </div>
      `;
    });
  } catch (error) {
    contenedor.innerHTML = "<p>Error conectando con la API</p>";
  }
}