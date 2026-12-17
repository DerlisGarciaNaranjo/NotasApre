// ===================================
// 1. ELEMENTOS DE LA APLICACION
// ===================================

const panelInicio = document.getElementById("panelInicio");
const panelTemas = document.getElementById("panelTemas");
const panelChat = document.getElementById("panelChat");
const panelBiblioteca = document.getElementById("panelBiblioteca");
const panelPerfil = document.getElementById("panelPerfil");

const botonCrear = document.getElementById("crearTema");
const botonCrearDesdeTemas = document.getElementById("crearTemaDesdeTemas");
const botonVolver = document.getElementById("volverInicio");
const botonRecordar = document.getElementById("botonRecordar");
const botonVerTemas = document.getElementById("verTodosTemas");

const enlaceInicio = document.getElementById("enlaceInicio");
const enlaceTemas = document.getElementById("enlaceTemas");
const enlaceBiblioteca = document.getElementById("enlaceBiblioteca");
const enlacePerfil = document.getElementById("enlacePerfil");

const listaBiblioteca = document.getElementById("listaBiblioteca");
const seccionTemas = document.getElementById("misTemas");
const buscador = document.getElementById("buscador");

const nombreChat = document.getElementById("nombreChat");
const mensajes = document.getElementById("mensajes");

const formularioChat = document.getElementById("formularioChat");
const entradaMensaje = document.getElementById("entradaMensaje");

// Elementos del inicio
const totalTemas = document.getElementById("totalTemas");
const totalApuntes = document.getElementById("totalApuntes");
const temasEstudiados = document.getElementById("temasEstudiados");
const actividadReciente = document.getElementById("actividadReciente");

// Elementos del perfil
const formularioPerfil = document.getElementById("formularioPerfil");
const nombrePerfil = document.getElementById("nombrePerfil");
const usuarioPerfil = document.getElementById("usuarioPerfil");
const biografiaPerfil = document.getElementById("biografiaPerfil");
const interesesPerfil = document.getElementById("interesesPerfil");
const conocimientosPerfil = document.getElementById("conocimientosPerfil");
const fotoPerfil = document.getElementById("fotoPerfil");

const imagenPerfil = document.getElementById("imagenPerfil");
const inicialPerfil = document.getElementById("inicialPerfil");
const nombreVisiblePerfil = document.getElementById("nombreVisiblePerfil");
const usuarioVisiblePerfil = document.getElementById("usuarioVisiblePerfil");
const biografiaVisiblePerfil = document.getElementById("biografiaVisiblePerfil");

const interesesVisiblesPerfil = document.getElementById("interesesVisiblesPerfil");
const conocimientosVisiblesPerfil = document.getElementById("conocimientosVisiblesPerfil");
const estadoGuardadoPerfil = document.getElementById("estadoGuardadoPerfil");


// ===================================
// 2. ALMACENAMIENTO DE TEMAS
// ===================================

let temas = [];

try {

    temas = JSON.parse(
        localStorage.getItem("notasApreTemas")
    ) || [];

} catch (error) {

    temas = [];

}

// Comprobar que los temas tengan una lista de mensajes
temas = temas.map(function(tema) {

    if (!Array.isArray(tema.mensajes)) {
        tema.mensajes = [];
    }

    return tema;

});

let temaActual = null;


// GUARDAR TEMAS
function guardarTemas() {

    try {

        localStorage.setItem(
            "notasApreTemas",
            JSON.stringify(temas)
        );

    } catch (error) {

        alert("No se pudieron guardar los cambios en el navegador.");

    }

}


// ===================================
// 3. CAMBIAR DE SECCION
// ===================================

function mostrarSeccion(seccion) {

    panelInicio.hidden = true;
    panelTemas.hidden = true;
    panelChat.hidden = true;
    panelBiblioteca.hidden = true;
    panelPerfil.hidden = true;

    enlaceInicio.classList.remove("activo");
    enlaceTemas.classList.remove("activo");
    enlaceBiblioteca.classList.remove("activo");
    enlacePerfil.classList.remove("activo");

    temaActual = null;

    if (seccion === "inicio") {

        panelInicio.hidden = false;
        enlaceInicio.classList.add("activo");

        actualizarInicio();

    }

    if (seccion === "temas") {

        panelTemas.hidden = false;
        enlaceTemas.classList.add("activo");

        mostrarTemas();

    }

    if (seccion === "biblioteca") {

        panelBiblioteca.hidden = false;
        enlaceBiblioteca.classList.add("activo");

        mostrarBiblioteca();

    }

    if (seccion === "perfil") {

        panelPerfil.hidden = false;
        enlacePerfil.classList.add("activo");

        mostrarPerfil();

    }

}


// ===================================
// 4. ACTUALIZAR EL INICIO
// ===================================

function actualizarInicio() {

    totalTemas.textContent = temas.length;

    let cantidadTotalApuntes = 0;
    let cantidadTemasEstudiados = 0;

    temas.forEach(function(tema) {

        const apuntes = tema.mensajes.filter(function(mensaje) {

            return mensaje.tipo === "usuario";

        });

        cantidadTotalApuntes += apuntes.length;

        if (apuntes.length > 0) {
            cantidadTemasEstudiados++;
        }

    });

    totalApuntes.textContent = cantidadTotalApuntes;
    temasEstudiados.textContent = cantidadTemasEstudiados;

    mostrarActividadReciente();

}


// ===================================
// 5. MOSTRAR ACTIVIDAD RECIENTE
// ===================================

function mostrarActividadReciente() {

    actividadReciente.innerHTML = "";

    if (temas.length === 0) {

        const mensaje = document.createElement("p");

        mensaje.className = "mensaje-vacio";

        mensaje.textContent =
            "Todavía no tienes actividad. Crea tu primer tema para comenzar a estudiar.";

        actividadReciente.appendChild(mensaje);

        return;

    }

    const temasOrdenados = temas.map(function(tema, indice) {

        const mensajesDelTema = tema.mensajes || [];

        let ultimaFecha = tema.fechaCreacion || "";

        if (mensajesDelTema.length > 0) {

            const ultimoMensaje = mensajesDelTema[mensajesDelTema.length - 1];

            if (ultimoMensaje.fecha) {
                ultimaFecha = ultimoMensaje.fecha;
            }

        }

        return {
            tema: tema,
            fecha: ultimaFecha,
            indice: indice
        };

    });

    temasOrdenados.sort(function(a, b) {

        const fechaA = new Date(a.fecha).getTime() || 0;
        const fechaB = new Date(b.fecha).getTime() || 0;

        if (fechaA === fechaB) {
            return b.indice - a.indice;
        }

        return fechaB - fechaA;

    });

    const recientes = temasOrdenados.slice(0, 4);

    recientes.forEach(function(elemento) {

        const tema = elemento.tema;

        const tarjeta = document.createElement("div");
        tarjeta.className = "tarjeta-actividad";

        const informacion = document.createElement("div");
        informacion.className = "informacion-actividad";

        const titulo = document.createElement("h3");
        titulo.textContent = tema.nombre;

        const cantidadApuntes = tema.mensajes.filter(function(mensaje) {

            return mensaje.tipo === "usuario";

        }).length;

        const descripcion = document.createElement("p");

        descripcion.textContent =
            cantidadApuntes + " apuntes guardados";

        const botonAbrir = document.createElement("button");

        botonAbrir.textContent = "Continuar estudiando";

        botonAbrir.addEventListener("click", function() {

            abrirChat(tema.id);

        });

        informacion.appendChild(titulo);
        informacion.appendChild(descripcion);

        tarjeta.appendChild(informacion);
        tarjeta.appendChild(botonAbrir);

        actividadReciente.appendChild(tarjeta);

    });

}


// ===================================
// 6. MOSTRAR LOS TEMAS
// ===================================

function mostrarTemas() {

    seccionTemas.innerHTML = "";

    const texto = buscador.value.toLowerCase().trim();

    const temasFiltrados = temas.filter(function(tema) {

        return tema.nombre.toLowerCase().includes(texto);

    });

    if (temasFiltrados.length === 0) {

        const mensaje = document.createElement("p");

        mensaje.className = "mensaje-vacio";

        mensaje.textContent = temas.length === 0
            ? "Todavía no tienes temas guardados. Crea uno para comenzar."
            : "No se encontraron temas con ese nombre.";

        seccionTemas.appendChild(mensaje);

        return;

    }

    temasFiltrados.forEach(function(tema) {

        const tarjeta = document.createElement("div");
        tarjeta.className = "tema";

        const titulo = document.createElement("h3");
        titulo.textContent = tema.nombre;

        const descripcion = document.createElement("p");

        const cantidadApuntes = tema.mensajes.filter(function(mensaje) {

            return mensaje.tipo === "usuario";

        }).length;

        descripcion.textContent =
            cantidadApuntes + " apuntes guardados.";

        const botonAbrir = document.createElement("button");
        botonAbrir.className = "boton-abrir";
        botonAbrir.textContent = "Abrir chat";

        botonAbrir.addEventListener("click", function() {

            abrirChat(tema.id);

        });

        tarjeta.appendChild(titulo);
        tarjeta.appendChild(descripcion);
        tarjeta.appendChild(botonAbrir);

        seccionTemas.appendChild(tarjeta);

    });

}


// ===================================
// 7. CREAR UN NUEVO TEMA
// ===================================

function crearNuevoTema() {

    const nombre = prompt("¿Cómo se llamará tu nuevo tema?");

    if (nombre === null || nombre.trim() === "") {
        return;
    }

    const nuevoTema = {

        id: Date.now().toString(),

        nombre: nombre.trim(),

        fechaCreacion: new Date().toISOString(),

        mensajes: []

    };

    temas.push(nuevoTema);

    guardarTemas();

    mostrarSeccion("temas");

}

botonCrear.addEventListener("click", crearNuevoTema);
botonCrearDesdeTemas.addEventListener("click", crearNuevoTema);


// ===================================
// 8. ABRIR UN CHAT
// ===================================

function abrirChat(id) {

    temaActual = temas.find(function(tema) {

        return tema.id === id;

    });

    if (!temaActual) {
        return;
    }

    nombreChat.textContent = temaActual.nombre;

    panelInicio.hidden = true;
    panelTemas.hidden = true;
    panelBiblioteca.hidden = true;
    panelPerfil.hidden = true;
    panelChat.hidden = false;

    enlaceInicio.classList.remove("activo");
    enlaceTemas.classList.add("activo");
    enlaceBiblioteca.classList.remove("activo");
    enlacePerfil.classList.remove("activo");

    mostrarMensajes();

}


// ===================================
// 9. MOSTRAR LOS MENSAJES
// ===================================

function mostrarMensajes() {

    mensajes.innerHTML = "";

    if (!temaActual) {
        return;
    }

    if (temaActual.mensajes.length === 0) {

        const bienvenida = document.createElement("div");

        bienvenida.className = "mensaje sistema";

        bienvenida.textContent =
            "Este es tu espacio de estudio. " +
            "Comienza escribiendo tus primeros apuntes.";

        mensajes.appendChild(bienvenida);

    }

    temaActual.mensajes.forEach(function(mensaje) {

        const tarjeta = document.createElement("div");

        tarjeta.className = "mensaje " + mensaje.tipo;

        const autor = document.createElement("small");

        if (mensaje.tipo === "usuario") {

            autor.textContent = "Mis apuntes";

        } else {

            autor.textContent = mensaje.autor || "NotasApre";

        }

        const contenido = document.createElement("div");

        contenido.textContent = mensaje.texto;

        tarjeta.appendChild(autor);
        tarjeta.appendChild(contenido);

        mensajes.appendChild(tarjeta);

    });

    mensajes.scrollTop = mensajes.scrollHeight;

}


// ===================================
// 10. ENVIAR Y GUARDAR MENSAJES
// ===================================

formularioChat.addEventListener("submit", function(event) {

    event.preventDefault();

    const texto = entradaMensaje.value.trim();

    if (texto === "" || !temaActual) {
        return;
    }

    const nuevoMensaje = {

        tipo: "usuario",

        texto: texto,

        fecha: new Date().toISOString()

    };

    // Guardar solamente en el tema abierto
    temaActual.mensajes.push(nuevoMensaje);

    guardarTemas();

    mostrarMensajes();

    entradaMensaje.value = "";

    mostrarTemas();
    actualizarInicio();

});


// ===================================
// 11. BUSCAR TEMAS
// ===================================

buscador.addEventListener("input", function() {

    mostrarTemas();

});


// ===================================
// 12. VOLVER A MIS TEMAS
// ===================================

botonVolver.addEventListener("click", function() {

    mostrarSeccion("temas");

});


// ===================================
// 13. ABRIR LAS SECCIONES DEL MENU
// ===================================

enlaceInicio.addEventListener("click", function(event) {

    event.preventDefault();

    mostrarSeccion("inicio");

});

enlaceTemas.addEventListener("click", function(event) {

    event.preventDefault();

    mostrarSeccion("temas");

});

enlaceBiblioteca.addEventListener("click", function(event) {

    event.preventDefault();

    mostrarSeccion("biblioteca");

});

enlacePerfil.addEventListener("click", function(event) {

    event.preventDefault();

    mostrarSeccion("perfil");

});

botonVerTemas.addEventListener("click", function() {

    mostrarSeccion("temas");

});


// ===================================
// 14. MOSTRAR APUNTES EN LA BIBLIOTECA
// ===================================

function mostrarBiblioteca() {

    listaBiblioteca.innerHTML = "";

    let hayApuntes = false;

    temas.forEach(function(tema) {

        const apuntes = tema.mensajes.filter(function(mensaje) {

            return mensaje.tipo === "usuario";

        });

        if (apuntes.length > 0) {

            hayApuntes = true;

            const tarjeta = document.createElement("div");
            tarjeta.className = "tema";

            const titulo = document.createElement("h3");
            titulo.textContent = tema.nombre;

            const cantidad = document.createElement("p");

            cantidad.textContent =
                apuntes.length + " apuntes guardados.";

            tarjeta.appendChild(titulo);
            tarjeta.appendChild(cantidad);

            apuntes.forEach(function(mensaje) {

                const apunte = document.createElement("div");

                apunte.className = "apunte-biblioteca";

                apunte.textContent = mensaje.texto;

                tarjeta.appendChild(apunte);

            });

            const botonAbrir = document.createElement("button");

            botonAbrir.className = "boton-abrir";
            botonAbrir.textContent = "Abrir tema";

            botonAbrir.addEventListener("click", function() {

                abrirChat(tema.id);

            });

            tarjeta.appendChild(botonAbrir);

            listaBiblioteca.appendChild(tarjeta);

        }

    });

    if (!hayApuntes) {

        const mensaje = document.createElement("p");

        mensaje.className = "mensaje-vacio";

        mensaje.textContent =
            "Todavía no tienes apuntes guardados en tu biblioteca.";

        listaBiblioteca.appendChild(mensaje);

    }

}


// ===================================
// 15. RECORDAR TEMA
// ===================================

botonRecordar.addEventListener("click", function() {

    if (!temaActual) {
        return;
    }

    // Obtener únicamente los apuntes del chat abierto
    const apuntes = temaActual.mensajes.filter(function(mensaje) {

        return mensaje.tipo === "usuario";

    });

    if (apuntes.length === 0) {

        alert("Primero debes guardar algunos apuntes en este tema.");

        return;

    }

    let repaso = "REPASO DE: " + temaActual.nombre + "\n\n";

    repaso += "Estos son los apuntes que has guardado:\n\n";

    apuntes.forEach(function(apunte, indice) {

        repaso += (indice + 1) + ". " + apunte.texto + "\n\n";

    });

    repaso +=
        "Este repaso utiliza únicamente los apuntes de este chat. " +
        "La inteligencia artificial todavía no está conectada, " +
        "por lo que aún no puede reformular tus apuntes para explicarlos mejor.";

    const mensajeRepaso = {

        tipo: "sistema",

        autor: "NotasApre · Repaso de tus apuntes",

        texto: repaso,

        fecha: new Date().toISOString()

    };

    // Guardar el repaso dentro del mismo chat
    temaActual.mensajes.push(mensajeRepaso);

    guardarTemas();

    mostrarMensajes();

    actualizarInicio();

});


// ===================================
// 16. MI PERFIL
// ===================================

// Datos iniciales del perfil
let perfil = {
    nombre: "",
    usuario: "",
    biografia: "",
    intereses: [],
    conocimientos: [],
    foto: ""
};


// CARGAR PERFIL GUARDADO
function cargarPerfil() {

    try {

        const datosGuardados = localStorage.getItem("notasAprePerfil");

        if (datosGuardados) {

            const datos = JSON.parse(datosGuardados);

            if (datos && typeof datos === "object") {

                perfil = {
                    nombre: datos.nombre || "",
                    usuario: datos.usuario || "",
                    biografia: datos.biografia || "",
                    intereses: Array.isArray(datos.intereses) ? datos.intereses : [],
                    conocimientos: Array.isArray(datos.conocimientos) ? datos.conocimientos : [],
                    foto: typeof datos.foto === "string" ? datos.foto : ""
                };

            }

        }

    } catch (error) {

        console.error("No se pudo cargar el perfil:", error);

    }

}


// GUARDAR PERFIL
function guardarPerfil() {

    try {

        localStorage.setItem(
            "notasAprePerfil",
            JSON.stringify(perfil)
        );

        return true;

    } catch (error) {

        alert(
            "No se pudo guardar el perfil. " +
            "Es posible que la foto sea demasiado grande."
        );

        return false;

    }

}


// MOSTRAR PERFIL
function mostrarPerfil() {

    cargarPerfil();

    nombrePerfil.value = perfil.nombre;
    usuarioPerfil.value = perfil.usuario;
    biografiaPerfil.value = perfil.biografia;
    interesesPerfil.value = perfil.intereses.join(", ");
    conocimientosPerfil.value = perfil.conocimientos.join(", ");

    actualizarVistaPerfil();

}


// ACTUALIZAR LA PRESENTACION DEL PERFIL
function actualizarVistaPerfil() {

    const nombre = perfil.nombre.trim() || "Mi nombre";
    const usuario = perfil.usuario.trim();

    nombreVisiblePerfil.textContent = nombre;

    usuarioVisiblePerfil.textContent =
        usuario ? "@" + usuario.replace(/^@/, "") : "@usuario";

    biografiaVisiblePerfil.textContent =
        perfil.biografia.trim() || "Cuéntales a los demás quién eres.";

    inicialPerfil.textContent =
        nombre.trim().charAt(0).toUpperCase() || "N";

    if (perfil.foto) {

        imagenPerfil.src = perfil.foto;
        imagenPerfil.hidden = false;
        inicialPerfil.hidden = true;

    } else {

        imagenPerfil.removeAttribute("src");
        imagenPerfil.hidden = true;
        inicialPerfil.hidden = false;

    }

    mostrarEtiquetas(
        interesesVisiblesPerfil,
        perfil.intereses,
        "Aún no has agregado intereses."
    );

    mostrarEtiquetas(
        conocimientosVisiblesPerfil,
        perfil.conocimientos,
        "Aún no has agregado conocimientos."
    );

}


// MOSTRAR INTERESES Y CONOCIMIENTOS
function mostrarEtiquetas(contenedor, elementos, mensajeVacio) {

    contenedor.innerHTML = "";

    if (!elementos || elementos.length === 0) {

        const mensaje = document.createElement("span");
        mensaje.textContent = mensajeVacio;

        contenedor.appendChild(mensaje);

        return;

    }

    elementos.forEach(function(elemento) {

        const etiqueta = document.createElement("span");
        etiqueta.textContent = elemento;

        contenedor.appendChild(etiqueta);

    });

}


// CONVERTIR TEXTO EN LISTAS
function convertirEnLista(texto) {

    return texto
        .split(",")
        .map(function(elemento) {
            return elemento.trim();
        })
        .filter(function(elemento) {
            return elemento !== "";
        });

}


// GUARDAR CAMBIOS DEL PERFIL
formularioPerfil.addEventListener("submit", function(event) {

    event.preventDefault();

    perfil.nombre = nombrePerfil.value.trim();

    perfil.usuario = usuarioPerfil.value
        .trim()
        .replace(/^@/, "");

    perfil.biografia = biografiaPerfil.value.trim();

    perfil.intereses = convertirEnLista(interesesPerfil.value);

    perfil.conocimientos = convertirEnLista(conocimientosPerfil.value);

    if (guardarPerfil()) {

        actualizarVistaPerfil();

        estadoGuardadoPerfil.textContent = "✓ Tus cambios se guardaron correctamente.";

    } else {

        estadoGuardadoPerfil.textContent = "No se pudieron guardar los cambios.";

    }

});


// ===================================
// 17. CAMBIAR FOTO DE PERFIL
// ===================================

fotoPerfil.addEventListener("change", function() {

    const archivo = fotoPerfil.files[0];

    if (!archivo) {
        return;
    }

    if (!archivo.type.startsWith("image/")) {

        alert("Selecciona un archivo de imagen válido.");

        fotoPerfil.value = "";

        return;

    }

    if (archivo.size > 5 * 1024 * 1024) {

        alert("La imagen debe pesar menos de 5 MB.");

        fotoPerfil.value = "";

        return;

    }

    const lector = new FileReader();

    lector.onload = function(event) {

        const imagen = new Image();

        imagen.onload = function() {

            const canvas = document.createElement("canvas");

            const limite = 400;

            let ancho = imagen.width;
            let alto = imagen.height;

            if (ancho > alto && ancho > limite) {

                alto = Math.round(alto * limite / ancho);
                ancho = limite;

            } else if (alto > limite) {

                ancho = Math.round(ancho * limite / alto);
                alto = limite;

            }

            canvas.width = ancho;
            canvas.height = alto;

            const contexto = canvas.getContext("2d");

            contexto.drawImage(imagen, 0, 0, ancho, alto);

            const fotoReducida = canvas.toDataURL("image/jpeg", 0.78);

            const fotoAnterior = perfil.foto;

            perfil.foto = fotoReducida;

            if (guardarPerfil()) {

                actualizarVistaPerfil();

                estadoGuardadoPerfil.textContent =
                    "✓ Foto de perfil actualizada.";

            } else {

                perfil.foto = fotoAnterior;

                actualizarVistaPerfil();

                fotoPerfil.value = "";

            }

        };

        imagen.onerror = function() {

            alert("No se pudo abrir la imagen seleccionada.");

            fotoPerfil.value = "";

        };

        imagen.src = event.target.result;

    };

    lector.onerror = function() {

        alert("No se pudo leer el archivo seleccionado.");

    };

    lector.readAsDataURL(archivo);

});


// ===================================
// 18. MOSTRAR DATOS AL INICIAR
// ===================================

cargarPerfil();

mostrarSeccion("inicio");
