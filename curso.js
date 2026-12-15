const URL_MOODLE = "https://tu-enlace-moodle.ejemplo.edu.co";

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

fetch("./cursos.json")
  .then(function (respuesta) {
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
      contenedorDetalle.innerHTML = `
        <div>
          <h2>Programa no encontrado</h2>
          <p>No se encontró información para el curso solicitado.</p>
        </div>
        <div>
          <a href="index.html#cursos">← Volver a la oferta académica</a>
        </div>
      `;
      return;
    }

    document.title = `${cursoEncontrado.titulo} — Campus Virtual`;

    let descripcionTexto = "Programa formativo disponible en el aula virtual.";
    if (cursoEncontrado.descripcion) {
      descripcionTexto = cursoEncontrado.descripcion;
    }

    let listaTemarioHtml = "";
    if (cursoEncontrado.temario && cursoEncontrado.temario.length > 0) {
      listaTemarioHtml = "<h3>Contenidos principales</h3><ul>";
      for (let j = 0; j < cursoEncontrado.temario.length; j++) {
        listaTemarioHtml += `<li>${cursoEncontrado.temario[j]}</li>`;
      }
      listaTemarioHtml += "</ul>";
    }

    let destinoMoodle = URL_MOODLE;
    if (cursoEncontrado.urlMoodle) {
      destinoMoodle = cursoEncontrado.urlMoodle;
    }

    contenedorDetalle.innerHTML = `
      <div>
        <span class="etiqueta">${cursoEncontrado.categoria} · ${cursoEncontrado.horas} · ${cursoEncontrado.estado}</span>
        <h2>${cursoEncontrado.titulo}</h2>
        <p>${descripcionTexto}</p>
        ${listaTemarioHtml}
      </div>
      <p>
      <div>
        <a class="btn-moodle" href="${destinoMoodle}" target="_blank" rel="noopener">Entrar al aula en Moodle ↗</a>
      </div>
    `;
  })
  .catch(function () {
    contenedorDetalle.innerHTML = "<p>No se pudo cargar la información del curso.</p>";
  });

const spanAnio = document.getElementById("anio-actual");
if (spanAnio) {
  spanAnio.textContent = new Date().getFullYear();
}