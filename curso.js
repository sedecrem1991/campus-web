const URL_MOODLE = "https://tu-enlace-moodle.ejemplo.edu.co";
const IMAGEN_POR_DEFECTO = "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80";

const enlaceSuperior = document.getElementById("btn-moodle-top");
const enlaceFooter = document.getElementById("btn-moodle-footer");
const contenedorDetalle = document.getElementById("detalle-curso");

if (enlaceSuperior) {
  enlaceSuperior.href = URL_MOODLE;
}
if (enlaceFooter) {
  enlaceFooter.href = URL_MOODLE;
}

const parametros = new URLSearchParams(window.location.search);
const cursoId = parametros.get("id");

if (contenedorDetalle) {
  fetch("./cursos.json")
    .then(function (respuesta) {
      if (!respuesta.ok) {
        throw new Error("Error al cargar cursos.json");
      }
      return respuesta.json();
    })
    .then(function (cursos) {
      let cursoEncontrado = null;

      for (let i = 0; i < cursos.length; i++) {
        if (cursos[i].id === cursoId) {
          cursoEncontrado = cursos[i];
          break;
        }
      }

      if (!cursoEncontrado) {
        document.title = "Programa no encontrado — Campus Virtual";
        contenedorDetalle.innerHTML = `
          <section class="curso-hero">
            <div>
              <span class="ruta-etiqueta">AVISO</span>
              <h2>Programa no encontrado</h2>
              <p class="ruta-descripcion">No se encontró información para el curso solicitado.</p>
              <div class="curso-acciones">
                <a class="btn-moodle" href="index.html#cursos">← Volver al catálogo</a>
              </div>
            </div>
          </section>
        `;
        return;
      }

      document.title = `${cursoEncontrado.titulo} — Campus Virtual`;

      let descripcionTexto = "Programa formativo en modalidad virtual con acceso directo al aula en Moodle.";
      if (cursoEncontrado.descripcion) {
        descripcionTexto = cursoEncontrado.descripcion;
      }

      let modalidadTexto = "100% Virtual";
      if (cursoEncontrado.modalidad) {
        modalidadTexto = cursoEncontrado.modalidad;
      }

      let imagenCurso = IMAGEN_POR_DEFECTO;
      if (cursoEncontrado.imagen) {
        imagenCurso = cursoEncontrado.imagen;
      }

      let temasHtml = "";
      if (cursoEncontrado.temario && cursoEncontrado.temario.length > 0) {
        for (let j = 0; j < cursoEncontrado.temario.length; j++) {
          const numTema = String(j + 1).padStart(2, "0");
          const item = cursoEncontrado.temario[j];

          let tituloTema = item;
          let detalleTema = `Módulo virtual · ${cursoEncontrado.titulo}`;
          let imagenTema = imagenCurso;

          if (typeof item === "object" && item !== null) {
            if (item.titulo) {
              tituloTema = item.titulo;
            }
            if (item.detalle) {
              detalleTema = item.detalle;
            }
            if (item.imagen) {
              imagenTema = item.imagen;
            }
          }

          temasHtml += `
            <div class="acordeon-item">
              <button type="button" class="acordeon-encabezado" aria-expanded="false">
                <span class="fila-numero">${numTema}</span>
                <span class="acordeon-titulo-grupo">
                  <strong>${tituloTema}</strong>
                  <small>Módulo virtual · ${cursoEncontrado.titulo}</small>
                </span>
                <span class="acordeon-icono" aria-hidden="true">+</span>
              </button>
              <div class="acordeon-cuerpo">
                <div class="acordeon-contenido">
                  <img src="${imagenTema}" alt="${tituloTema}" class="acordeon-img">
                  <p>${detalleTema}</p>
                </div>
              </div>
            </div>
          `;
        }
      } else {
        temasHtml = `
          <div class="acordeon-item">
            <button type="button" class="acordeon-encabezado" aria-expanded="false">
              <span class="fila-numero">01</span>
              <span class="acordeon-titulo-grupo">
                <strong>Contenido del programa</strong>
                <small>Consulta las actividades y recursos dentro del aula virtual.</small>
              </span>
              <span class="acordeon-icono" aria-hidden="true">+</span>
            </button>
            <div class="acordeon-cuerpo">
              <div class="acordeon-contenido">
                <p>Las actividades y materiales se habilitan directamente en Moodle.</p>
              </div>
            </div>
          </div>
        `;
      }

      let destinoMoodle = URL_MOODLE;
      if (cursoEncontrado.urlMoodle) {
        destinoMoodle = cursoEncontrado.urlMoodle;
      }

      contenedorDetalle.innerHTML = `
        <section class="curso-hero curso-hero-grid">
          <div>
            <span class="ruta-etiqueta">${cursoEncontrado.categoria} · ${modalidadTexto}</span>
            <h2>${cursoEncontrado.titulo}</h2>
            <p class="ruta-descripcion">${descripcionTexto}</p>
            <div class="curso-acciones">
              <a class="btn-moodle" href="${destinoMoodle}" target="_blank" rel="noopener">Entrar al aula en Moodle ↗</a>
              <a href="index.html#cursos">← Volver al catálogo</a>
            </div>
          </div>
          <div class="curso-imagen-caja">
            <img src="${imagenCurso}" alt="${cursoEncontrado.titulo}">
          </div>
        </section>

        <section class="curso-ficha">
          <div class="curso-ficha-grid">
            <div>
              <span class="ficha-etiqueta">DURACIÓN</span>
              <strong>${cursoEncontrado.horas}</strong>
              <p>Estudio en entorno virtual</p>
            </div>
            <div>
              <span class="ficha-etiqueta">MODALIDAD</span>
              <strong>${modalidadTexto}</strong>
              <p>Acceso desde plataforma Moodle</p>
            </div>
            <div>
              <span class="ficha-etiqueta">ESTADO</span>
              <strong>${cursoEncontrado.estado}</strong>
              <p>Programa: ${cursoEncontrado.categoria}</p>
            </div>
          </div>
        </section>

        <section class="seccion-cursos ruta-programas">
          <div class="ruta-intro">
            <span class="ruta-etiqueta">RUTA DE APRENDIZAJE</span>
            <h3 class="titulo-seccion">Contenidos del programa</h3>
            <p class="ruta-descripcion">
              Estructura temática organizada para avanzar paso a paso dentro del aula virtual.
            </p>
          </div>
          <div class="lista-ruta">
            ${temasHtml}
          </div>
        </section>
      `;

      const botonesAcordeon = contenedorDetalle.querySelectorAll(".acordeon-encabezado");
      for (let k = 0; k < botonesAcordeon.length; k++) {
        botonesAcordeon[k].addEventListener("click", function () {
          const itemPadre = this.closest(".acordeon-item");
          const estaAbierto = itemPadre.classList.contains("abierto");
          const icono = this.querySelector(".acordeon-icono");

          if (estaAbierto) {
            itemPadre.classList.remove("abierto");
            this.setAttribute("aria-expanded", "false");
            if (icono) icono.textContent = "+";
          } else {
            itemPadre.classList.add("abierto");
            this.setAttribute("aria-expanded", "true");
            if (icono) icono.textContent = "−";
          }
        });
      }
    })
    .catch(function () {
      contenedorDetalle.innerHTML = "<p>No se pudo cargar la información del curso.</p>";
    });
}

const spanAnio = document.getElementById("anio-actual");
if (spanAnio) {
  spanAnio.textContent = new Date().getFullYear();
}