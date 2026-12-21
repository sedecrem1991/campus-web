const URL_MOODLE = "https://tu-enlace-moodle.ejemplo.edu.co";
const WHATSAPP_DESTINO = "573000000000";

const contenedorCursos = document.getElementById("lista-cursos");
const botonesFiltro = document.querySelectorAll(".filtro");
const enlaceSuperior = document.getElementById("btn-moodle-top");
const enlaceFooter = document.getElementById("btn-moodle-footer");
const selectPrograma = document.getElementById("pre-programa");
const selectorCustom = document.getElementById("selector-programa-custom");
const btnProgramaTrigger = document.getElementById("btn-programa-trigger");
const textoProgramaSeleccionado = document.getElementById("texto-programa-seleccionado");
const listaOpcionesPrograma = document.getElementById("lista-opciones-programa");
const formPreinscripcion = document.getElementById("form-preinscripcion");

const modalPrivacidad = document.getElementById("modal-privacidad");
const btnCancelarPrivacidad = document.getElementById("btn-cancelar-privacidad");
const btnAceptarPrivacidad = document.getElementById("btn-aceptar-privacidad");

if (enlaceSuperior) {
  enlaceSuperior.href = URL_MOODLE;
}
if (enlaceFooter) {
  enlaceFooter.href = URL_MOODLE;
}

let cursos = [];
let urlWhatsAppPendiente = "";

function cerrarSelectorPrograma() {
  if (!selectorCustom || !btnProgramaTrigger) {
    return;
  }
  selectorCustom.classList.remove("abierto");
  btnProgramaTrigger.setAttribute("aria-expanded", "false");
}

function cerrarModalPrivacidad() {
  if (!modalPrivacidad) {
    return;
  }
  modalPrivacidad.hidden = true;
  urlWhatsAppPendiente = "";
}

function mostrarCursos(categoriaSeleccionada) {
  if (!contenedorCursos) {
    return;
  }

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

function cargarSelectorCursos() {
  if (!listaOpcionesPrograma || !selectPrograma || !textoProgramaSeleccionado) {
    return;
  }

  listaOpcionesPrograma.innerHTML = "";
  selectPrograma.value = "";
  textoProgramaSeleccionado.textContent = "Selecciona uno";

  for (let i = 0; i < cursos.length; i++) {
    const curso = cursos[i];
    const item = document.createElement("li");
    item.className = "selector-opcion";
    item.setAttribute("role", "option");
    item.setAttribute("data-value", curso.id);
    item.textContent = `${curso.titulo} (${curso.categoria})`;

    item.addEventListener("click", function () {
      selectPrograma.value = curso.id;
      textoProgramaSeleccionado.textContent = `${curso.titulo} (${curso.categoria})`;

      const opciones = listaOpcionesPrograma.querySelectorAll(".selector-opcion");
      for (let j = 0; j < opciones.length; j++) {
        opciones[j].classList.remove("seleccionada");
      }
      this.classList.add("seleccionada");

      cerrarSelectorPrograma();
    });

    listaOpcionesPrograma.appendChild(item);
  }
}

if (btnProgramaTrigger && selectorCustom) {
  btnProgramaTrigger.addEventListener("click", function (evento) {
    evento.stopPropagation();
    const estaAbierto = selectorCustom.classList.toggle("abierto");
    btnProgramaTrigger.setAttribute("aria-expanded", estaAbierto ? "true" : "false");
  });

  document.addEventListener("click", function (evento) {
    if (!selectorCustom.contains(evento.target)) {
      cerrarSelectorPrograma();
    }
  });
}

document.addEventListener("keydown", function (evento) {
  if (evento.key === "Escape") {
    cerrarSelectorPrograma();
    cerrarModalPrivacidad();
  }
});

if (btnCancelarPrivacidad) {
  btnCancelarPrivacidad.addEventListener("click", cerrarModalPrivacidad);
}

if (modalPrivacidad) {
  modalPrivacidad.addEventListener("click", function (evento) {
    if (evento.target === modalPrivacidad) {
      cerrarModalPrivacidad();
    }
  });
}

if (btnAceptarPrivacidad) {
  btnAceptarPrivacidad.addEventListener("click", function () {
    if (!urlWhatsAppPendiente) {
      return;
    }
    const destino = urlWhatsAppPendiente;
    cerrarModalPrivacidad();
    window.open(destino, "_blank", "noopener");
  });
}

if (formPreinscripcion) {
  formPreinscripcion.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nombre = document.getElementById("pre-nombre").value.trim();
    const telefono = document.getElementById("pre-telefono").value.trim();
    const correo = document.getElementById("pre-correo").value.trim();
    const cursoIdSeleccionado = selectPrograma ? selectPrograma.value : "";

    if (!cursoIdSeleccionado) {
      if (selectorCustom && btnProgramaTrigger) {
        selectorCustom.classList.add("abierto");
        btnProgramaTrigger.setAttribute("aria-expanded", "true");
        btnProgramaTrigger.focus();
      }
      return;
    }

    let tituloPrograma = cursoIdSeleccionado;
    for (let i = 0; i < cursos.length; i++) {
      if (cursos[i].id === cursoIdSeleccionado) {
        tituloPrograma = cursos[i].titulo;
        break;
      }
    }

    const textoMensaje =
      "Hola, quiero preinscribirme en el campus virtual:\n" +
      "• Nombre: " + nombre + "\n" +
      "• Celular/WhatsApp: " + telefono + "\n" +
      "• Correo: " + correo + "\n" +
      "• Programa: " + tituloPrograma + "\n" +
      "• ID programa: " + cursoIdSeleccionado;

    urlWhatsAppPendiente = `https://wa.me/${WHATSAPP_DESTINO}?text=${encodeURIComponent(textoMensaje)}`;

    if (modalPrivacidad) {
      modalPrivacidad.hidden = false;
      if (btnAceptarPrivacidad) {
        btnAceptarPrivacidad.focus();
      }
    } else {
      window.open(urlWhatsAppPendiente, "_blank", "noopener");
    }
  });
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

if (contenedorCursos || listaOpcionesPrograma) {
  fetch("./cursos.json")
    .then(function (respuesta) {
      return respuesta.json();
    })
    .then(function (datos) {
      cursos = datos;
      mostrarCursos("Todos");
      cargarSelectorCursos();
    })
    .catch(function () {
      if (contenedorCursos) {
        contenedorCursos.innerHTML = "<p>No se pudo cargar el catálogo de cursos.</p>";
      }
    });
}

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

if (pista && puntosContenedor && btnPrev && btnNext) {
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
}

const spanAnio = document.getElementById("anio-actual");
if (spanAnio) {
  spanAnio.textContent = new Date().getFullYear();
}