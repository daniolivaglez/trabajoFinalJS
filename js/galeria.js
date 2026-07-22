// Con la función cargamos los productos y los pintamos en la galería
function cargar_galeria() {
    // llamada ajax usando jquery igual que para las noticias, leyendo un archivo JSON
    $.ajax({
        url: '../data/productos.json',
        type: 'GET',
        // indicamos que el archivo es JSON para que jquery lo convierta solo en objeto
        dataType: 'json',
        success: function (productos) {
            var cadena = "";
            // recorremos el array y montamos una cadena de html
            for (var i = 0; i < productos.length; i++) {
                cadena = cadena + "<div class='gallery-grid-item'>";
                cadena = cadena + "<img src='" + productos[i].imagen + "' alt='" + productos[i].nombre + "'>";
                cadena = cadena + "<div class='gallery-grid-item-info'>";
                cadena = cadena + "<h3>" + productos[i].nombre + "</h3>";
                cadena = cadena + "<p>" + productos[i].descripcion + "</p>";
                cadena = cadena + "<p class='precio-producto'>" + productos[i].precio + " €</p>";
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
        // mostramos un mensaje en la propia página si ocurre algún error (sin alert)
        error: function (xhr, status) {
            $("#galeria-grid").html("<p>Disculpe, en este momento no se pueden mostrar los productos.</p>");
        }
    });
}

// llamamos a la función cuando se carga la página de galería
cargar_galeria();
