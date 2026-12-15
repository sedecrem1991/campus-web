const URL_MOODLE = "https://tu-enlace-moodle.ejemplo.edu.co";

const contenedorCursos = document.getElementById("lista-cursos");
const botonesFiltro = document.querySelectorAll(".filtro");
const enlaceSuperior = document.getElementById("btn-moodle-top");

enlaceSuperior.href = URL_MOODLE;

let cursos = [];

function mostrarCursos(categoriaSeleccionada) {
  contenedorCursos.innerHTML = "";

  for (let i = 0; i < cursos.length; i++) {
    const curso = cursos[i];

    if (categoriaSeleccionada === "Todos" || curso.categoria === categoriaSeleccionada) {
      const tarjeta = document.createElement("article");
      tarjeta.className = "tarjeta";
      tarjeta.innerHTML = `
        <div>
          <span class="etiqueta">${curso.categoria} · ${curso.horas}</span>
          <h3>${curso.titulo}</h3>
          <p>Estado: ${curso.estado}</p>
        </div>
        <a class="enlace-curso" href="${URL_MOODLE}" target="_blank" rel="noopener">Abrir en Moodle →</a>
      `;
      contenedorCursos.appendChild(tarjeta);
    }
  }
}

for (let i = 0; i < botonesFiltro.length; i++) {
  botonesFiltro[i].addEventListener("click", function () {
    for (let j = 0; j < botonesFiltro.length; j++) {
      botonesFiltro[j].classList.remove("activo");
    }
    this.classList.add("activo");
    mostrarCursos(this.dataset.categoria);
  });
}

fetch("./cursos.json")
  .then(function (respuesta) {
    return respuesta.json();
  })
  .then(function (datos) {
    cursos = datos;
    mostrarCursos("Todos");
  })
  .catch(function () {
    contenedorCursos.innerHTML = "<p>No se pudo cargar el catálogo de cursos.</p>";
  });