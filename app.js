const URL_MOODLE = "https://tu-enlace-moodle.ejemplo.edu.co";

const contenedorCursos = document.getElementById("lista-cursos");
const botonesFiltro = document.querySelectorAll(".filtro");
const enlaceSuperior = document.getElementById("btn-moodle-top");
const enlaceFooter = document.getElementById("btn-moodle-footer");

if (enlaceSuperior) {
  enlaceSuperior.href = URL_MOODLE;
}
if (enlaceFooter) {
  enlaceFooter.href = URL_MOODLE;
}

let cursos = [];

function mostrarCursos(categoriaSeleccionada) {
  contenedorCursos.innerHTML = "";
  let contadorVisible = 0;

  for (let i = 0; i < cursos.length; i++) {
    const curso = cursos[i];

    if (categoriaSeleccionada === "Todos" || curso.categoria === categoriaSeleccionada) {
      contadorVisible++;
      const numeroFormateado = String(contadorVisible).padStart(2, "0");

      const fila = document.createElement("article");
      fila.className = "fila-programa";
      fila.innerHTML = `
        <span class="fila-numero">${numeroFormateado}</span>
        <div>
          <span class="etiqueta">${curso.categoria} · ${curso.horas}</span>
          <h3>${curso.titulo}</h3>
          <p>Estado: ${curso.estado}</p>
        </div>
        <a href="curso.html?id=${encodeURIComponent(curso.id)}" aria-label="Ver detalle de ${curso.titulo}">↗</a>
      `;
      contenedorCursos.appendChild(fila);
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

// CARRUSEL
const diapositivas = [
  {
    imagen: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80",
    texto: "Formación virtual y acceso directo a Moodle"
  },
  {
    imagen: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80",
    texto: "Rutas de aprendizaje y programas actualizados"
  },
  {
    imagen: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=1000&q=80",
    texto: "Consulta tus cursos y entra a tu aula virtual"
  }
];

const pista = document.getElementById("carrusel-pista");
const puntosContenedor = document.getElementById("carrusel-puntos");
const btnPrev = document.getElementById("carrusel-prev");
const btnNext = document.getElementById("carrusel-next");

const TIEMPO_CARRUSEL = 4500;
let indiceActual = 0;
let temporizadorCarrusel = null;

function iniciarAutoAvance() {
  clearInterval(temporizadorCarrusel);
  temporizadorCarrusel = setInterval(function () {
    irADiapositiva(indiceActual + 1);
  }, TIEMPO_CARRUSEL);
}

for (let i = 0; i < diapositivas.length; i++) {
  const slide = document.createElement("div");
  slide.className = "carrusel-slide";
  slide.innerHTML = `
    <img src="${diapositivas[i].imagen}" alt="${diapositivas[i].texto}">
    <div class="carrusel-caption">${diapositivas[i].texto}</div>
  `;
  pista.appendChild(slide);

  const punto = document.createElement("button");
  punto.type = "button";
  punto.className = i === 0 ? "carrusel-punto activo" : "carrusel-punto";
  punto.setAttribute("aria-label", `Ir a imagen ${i + 1}`);
  punto.addEventListener("click", function () {
    irADiapositiva(i);
  });
  puntosContenedor.appendChild(punto);
}

function irADiapositiva(nuevoIndice) {
  if (nuevoIndice < 0) {
    indiceActual = diapositivas.length - 1;
  } else if (nuevoIndice >= diapositivas.length) {
    indiceActual = 0;
  } else {
    indiceActual = nuevoIndice;
  }

  pista.style.transform = `translateX(-${indiceActual * 100}%)`;

  const puntos = document.querySelectorAll(".carrusel-punto");
  for (let i = 0; i < puntos.length; i++) {
    if (i === indiceActual) {
      puntos[i].classList.add("activo");
    } else {
      puntos[i].classList.remove("activo");
    }
  }

  iniciarAutoAvance();
}

btnPrev.addEventListener("click", function () {
  irADiapositiva(indiceActual - 1);
});

btnNext.addEventListener("click", function () {
  irADiapositiva(indiceActual + 1);
});

iniciarAutoAvance();

const spanAnio = document.getElementById("anio-actual");
if (spanAnio) {
  spanAnio.textContent = new Date().getFullYear();
}