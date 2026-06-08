// creamos función para cargar las noticias
function cargar_noticias() {
    // usamos ajax con jquery para cargar las noticias
    $.ajax({
        url: 'data/noticias.txt',
        type: 'GET',
        success: function (data) {
            // convertimos el archivo .txt en un json para recorrerlo con js
            objeto_json = eval("(" + data + ")");
            var cadena = "";
            // recorremos cada noticia y la concatenamos
            for (i = 0; i < objeto_json.length; i++) {
                cadena = cadena + "<article class='noticia'>";
                cadena = cadena + "<img src='" + objeto_json[i].imagen + "' alt='" + objeto_json[i].titulo + "'>";
                cadena = cadena + "<h3>" + objeto_json[i].titulo + "</h3>";
                cadena = cadena + "<p class='fecha-noticia'>" + objeto_json[i].fecha + "</p>";
                cadena = cadena + "<p>" + objeto_json[i].descripcion + "</p>";
                cadena = cadena + "</article>";
            }
            // añadimos la cadena de html creada dentro del div del index
            $("#noticias-container").html(cadena);
        },
        // si da error la llamada, mostramos un alert
        error: function (xhr, status) {
            alert('Disculpe, existió un problema');
        }
    });
}

// llamamos a la función cuando se carga el index
cargar_noticias();
