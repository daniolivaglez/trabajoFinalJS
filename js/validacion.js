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

// Cada función se llama al enviar el formulario y comprueba los campos uno a uno; 
// si alguno falla avisa con un alert, pone el foco en él con focus 
// y devuelve false para que el formulario no se envíe
function validar() {
    // COmprobamos el nombre
    if (!validar_nombre(presupuesto.nombre.value)) {
        alert("Introduce un nombre válido (solo letras, máximo 15).");
        presupuesto.nombre.focus();
        return false;
    }
    // Comprobamos los apellidos
    if (!validar_apellidos(presupuesto.apellidos.value)) {
        alert("Introduce unos apellidos válidos (solo letras, máximo 40).");
        presupuesto.apellidos.focus();
        return false;
    }
    // Comprobamos que el teléfono tiene que tener 9 números
    if (!validar_telefono(presupuesto.telefono.value)) {
        alert("El teléfono tiene que tener 9 números.");
        presupuesto.telefono.focus();
        return false;
    }
    // Comprobamos que el email tiene que seguir el patrón del ejemplo (daniolivasek10@gmail.com)
    if (!validar_email(presupuesto.email.value)) {
        alert("Introduce un email válido (ejemplo: daniolivasek10@gmail.com).");
        presupuesto.email.focus();
        return false;
    }
    // Obligamos a marcar la casilla de la política de privacidad
    if (presupuesto.politica.checked == false) {
        alert("Tienes que aceptar la política de privacidad.");
        presupuesto.politica.focus();
        return false;
    }
    // Si todo es correcto se envía el formulario
    return true;
}
