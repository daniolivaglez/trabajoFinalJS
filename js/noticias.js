// creamos función para cargar las noticias
function cargar_noticias() {
    // usamos ajax con jquery para cargar las noticias desde un archivo JSON
    $.ajax({
        url: 'data/noticias.json',
        type: 'GET',
        // indicamos que el archivo es JSON para que jquery lo convierta solo en objeto
        dataType: 'json',
        success: function (noticias) {
            var cadena = "";
            // recorremos cada noticia y la concatenamos
            for (var i = 0; i < noticias.length; i++) {
                cadena = cadena + "<article class='noticia'>";
                cadena = cadena + "<img src='" + noticias[i].imagen + "' alt='" + noticias[i].titulo + "'>";
                cadena = cadena + "<h3>" + noticias[i].titulo + "</h3>";
                cadena = cadena + "<p class='fecha-noticia'>" + noticias[i].fecha + "</p>";
                cadena = cadena + "<p>" + noticias[i].descripcion + "</p>";
                cadena = cadena + "</article>";
            }
            // añadimos la cadena de html creada dentro del div del index
            $("#noticias-container").html(cadena);
        },
        // si da error la llamada, mostramos un mensaje en la propia página (sin alert)
        error: function (xhr, status) {
            $("#noticias-container").html("<p>Disculpe, en este momento no se pueden mostrar las noticias.</p>");
        }
    });
}

// llamamos a la función cuando se carga el index
cargar_noticias();
