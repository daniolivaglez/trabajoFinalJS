// Función para validar los nombres con máximo de 15 caracteres
function validar_nombre(valor) {
    var patron = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{1,15}$/;
    return patron.test(valor);
}

// Función para validar los apellidos. Similar al del nombre pero con más caracteres
function validar_apellidos(valor) {
    var patron = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{1,40}$/;
    return patron.test(valor);
}

// Función para validar un teléfono de 9 dígitos
function validar_telefono(valor) {
    var patron = /^[0-9]{9}$/;
    return patron.test(valor);
}

// Función para validar el correo siguiendo la expresión regular
function validar_email(valor) {
    var patron = /^[a-z0-9._-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
    return patron.test(valor);
}

// Muestra un mensaje de error justo debajo del campo indicado.
// Reutiliza el span si ya existe y, si no, lo crea a continuación del campo.
function mostrar_error(id_campo, mensaje) {
    var error = $("#error-" + id_campo);
    if (error.length === 0) {
        error = $("<span class='error-mensaje' id='error-" + id_campo + "'></span>");
        var campo = $("#" + id_campo);
        // En los checkbox el texto va en una etiqueta justo después del campo,
        // así que ponemos el error detrás de esa etiqueta para que no quede en medio
        if (campo.is(":checkbox")) {
            campo.next("label").after(error);
        } else {
            campo.after(error);
        }
    }
    error.text(mensaje);
}

// Borra todos los mensajes de error y el de éxito antes de cada validación
function limpiar_mensajes() {
    $(".error-mensaje").text("");
    $("#mensaje-exito").remove();
}

// Comprueba los campos uno a uno; por cada campo incorrecto muestra el error
// debajo del campo. Devuelve true solo si todos los campos son válidos.
function validar() {
    limpiar_mensajes();
    var valido = true;

    // Comprobamos el nombre
    if (!validar_nombre(presupuesto.nombre.value)) {
        mostrar_error("nombre", "Introduce un nombre válido (solo letras, máximo 15).");
        valido = false;
    }
    // Comprobamos los apellidos
    if (!validar_apellidos(presupuesto.apellidos.value)) {
        mostrar_error("apellidos", "Introduce unos apellidos válidos (solo letras, máximo 40).");
        valido = false;
    }
    // Comprobamos que el teléfono tiene que tener 9 números
    if (!validar_telefono(presupuesto.telefono.value)) {
        mostrar_error("telefono", "El teléfono tiene que tener 9 números.");
        valido = false;
    }
    // Comprobamos que el email sigue el patrón del ejemplo (daniolivasek10@gmail.com)
    if (!validar_email(presupuesto.email.value)) {
        mostrar_error("email", "Introduce un email válido (ejemplo: daniolivasek10@gmail.com).");
        valido = false;
    }
    // Obligamos a marcar la casilla de la política de privacidad
    if (presupuesto.politica.checked === false) {
        mostrar_error("acepto-politica", "Tienes que aceptar la política de privacidad.");
        valido = false;
    }

    return valido;
}

// Enganchamos el envío del formulario en lugar de usar onsubmit en el HTML.
$(document).ready(function () {
    $("#presupuesto-form").on("submit", function (evento) {
        // Evitamos el envío real porque no hay servidor: así controlamos el aviso desde js
        evento.preventDefault();

        // Si todos los datos son correctos avisamos al usuario de que se ha enviado
        if (validar()) {
            var exito = $("<p id='mensaje-exito'>El formulario se ha enviado correctamente. Nos pondremos en contacto contigo.</p>");
            $("#presupuesto-form").append(exito);
            // Limpiamos el formulario tras el envío correcto
            this.reset();
        }
    });
});
