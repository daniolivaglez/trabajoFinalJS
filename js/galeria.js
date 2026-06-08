// Con la función cargamos los productos y los pintamos en la galería
function cargar_galeria() {
    // llamada ajax usando jquery igual que para las noticias
    $.ajax({
        url: '../data/productos.txt',
        type: 'GET',
        success: function (data) {
            // convertimos el texto del archivo en un array de js
            objeto_json = eval("(" + data + ")");
            var cadena = "";
            // recorremos el array y montamos una cadena de html
            for (i = 0; i < objeto_json.length; i++) {
                cadena = cadena + "<div class='gallery-grid-item'>";
                cadena = cadena + "<img src='" + objeto_json[i].imagen + "' alt='" + objeto_json[i].nombre + "'>";
                cadena = cadena + "<div class='gallery-grid-item-info'>";
                cadena = cadena + "<h3>" + objeto_json[i].nombre + "</h3>";
                cadena = cadena + "<p>" + objeto_json[i].descripcion + "</p>";
                cadena = cadena + "<p class='precio-producto'>" + objeto_json[i].precio + " €</p>";
                cadena = cadena + "</div>";
                cadena = cadena + "</div>";
            }
            // metemos el contenido montado en la galería
            $("#galeria-grid").html(cadena);
            // se repite la búsqueda cada vez que escribimos en el buscador
            $("#buscador").keyup(function () {
                // el texto escrito lo pasamos a minúscula
                var texto = $(this).val().toLowerCase();
                // recorremos cada elemento de la galería y lo mostramos si incluye o no el texto
                $(".gallery-grid-item").each(function () {
                    if ($(this).text().toLowerCase().indexOf(texto) >= 0) {
                        $(this).show();
                    } else {
                        $(this).hide();
                    }
                });
            });
        },
        // mandamos un alert si ocurre algún error
        error: function (xhr, status) {
            alert('Disculpe, existió un problema');
        }
    });
}

// llamamos a la función cuando se carga la página de galería
cargar_galeria();
