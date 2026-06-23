document.addEventListener("DOMContentLoaded", function() {
    if (typeof emailjs !== "undefined") {
        emailjs.init("s1ifiEq52tTXPDLz-");
    }

    const formulario = document.getElementById("formularioContacto");
    const themeToggle = document.getElementById("themeToggle");
    const welcomeMessage = document.getElementById("welcomeMessage");

    if (welcomeMessage) {
        welcomeMessage.textContent =
            "Bienvenido a Rectoría San José. Que este sitio sea una guía para la fe y el servicio.";
    }

    if (document.getElementById("clock")) {
        actualizarReloj();
        setInterval(actualizarReloj, 1000);
    }

    const temaGuardado = localStorage.getItem("temaPreferido") || "claro";
    aplicarTema(temaGuardado);

    if (themeToggle) {
        themeToggle.addEventListener("click", alternarTema);
    }

    if (formulario) {
        formulario.addEventListener("submit", function(event) {
            event.preventDefault();

            const nombre = document.querySelector('input[name="nombre"]').value;
            const respuesta = document.getElementById("respuesta");

            if (respuesta) {
                respuesta.innerHTML = "Enviando mensaje...";
            }

            if (typeof emailjs !== "undefined") {
                emailjs.sendForm(
                    "service_0e29p2d",
                    "template_make7s3",
                    this
                )
                .then(function() {
                    if (respuesta) {
                        respuesta.innerHTML =
                            "Gracias " + nombre + ", mensaje enviado correctamente ✔️";
                    }
                    formulario.reset();
                })
                .catch(function(error) {
                    if (respuesta) {
                        respuesta.innerHTML = "Error al enviar el mensaje";
                    }
                    console.log(error);
                });
            }
        });
    }
});

function actualizarReloj() {
    const reloj = document.getElementById("clock");
    if (!reloj) return;
    const ahora = new Date();
    const opciones = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    };
    reloj.textContent = ahora.toLocaleDateString("es-ES", opciones);
}

function aplicarTema(tema) {
    if (tema === "oscuro") {
        document.body.classList.add("theme-dark");
        const boton = document.getElementById("themeToggle");
        if (boton) boton.textContent = "Modo claro";
    } else {
        document.body.classList.remove("theme-dark");
        const boton = document.getElementById("themeToggle");
        if (boton) boton.textContent = "Modo oscuro";
    }
    localStorage.setItem("temaPreferido", tema);
}

function alternarTema() {
    const actual = document.body.classList.contains("theme-dark") ? "oscuro" : "claro";
    aplicarTema(actual === "oscuro" ? "claro" : "oscuro");
}

function abrirModal(tipo) {
    let titulo = "";
    let contenido = "";

    switch (tipo) {
        case "bautismo":
            titulo = "Has seleccionado Bautismo";
            contenido = `
            <ul>
                <li>Partida de nacimiento</li>
                <li>Constancia de padrinos</li>
                <li>Curso prebautismal</li>
                <li>Contactar secretaría parroquial</li>
            </ul>`;
            break;
        case "comunion":
            titulo = "Has seleccionado Primera Comunión";
            contenido = `
            <ul>
                <li>Tener edad adecuada</li>
                <li>Inscribirse en catequesis</li>
                <li>Participación en reuniones</li>
                <li>Presentar partida de bautismo</li>
            </ul>`;
            break;
        case "confirmacion":
            titulo = "Has seleccionado Confirmación";
            contenido = `
            <ul>
                <li>Partida de bautismo</li>
                <li>Asistir a formación</li>
                <li>Participar en encuentros</li>
                <li>Autorización de padres</li>
            </ul>`;
            break;
        case "matrimonio":
            titulo = "Has seleccionado Matrimonio";
            contenido = `
            <ul>
                <li>Expediente matrimonial</li>
                <li>Charlas prematrimoniales</li>
                <li>Partidas sacramentales</li>
                <li>Entrevista con el sacerdote</li>
            </ul>`;
            break;
    }

    const tituloModal = document.getElementById("tituloModal");
    const contenidoModal = document.getElementById("contenidoModal");
    const modal = document.getElementById("modalSacramento");
    if (tituloModal) tituloModal.innerHTML = titulo;
    if (contenidoModal) contenidoModal.innerHTML = contenido;
    if (modal) modal.style.display = "flex";
}

function cerrarModal() {
    const modal = document.getElementById("modalSacramento");
    if (modal) modal.style.display = "none";
}
