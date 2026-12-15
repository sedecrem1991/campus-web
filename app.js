const URL_MOODLE = "https://tu-enlace-moodle.ejemplo.edu.co";

const cursos = [
  {
    titulo: "Herramientas Digitales y Entornos Virtuales",
    categoria: "Curso",
    horas: "40 horas",
    estado: "Disponible"
  },
  {
    titulo: "Gestión de Proyectos y Metodologías Ágiles",
    categoria: "Diplomado",
    horas: "120 horas",
    estado: "Inscripciones abiertas"
  },
  {
    titulo: "Análisis de Datos con Hojas de Cálculo y SQL",
    categoria: "Curso",
    horas: "60 horas",
    estado: "Próximamente"
  }
];

const contenedorCursos = document.getElementById("lista-cursos");
const botonesFiltro = document.querySelectorAll(".filtro");
const enlaceSuperior = document.getElementById("btn-moodle-top");

enlaceSuperior.href = URL_MOODLE;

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

mostrarCursos("Todos");
