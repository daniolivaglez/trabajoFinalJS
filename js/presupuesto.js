// Función para calcular el precio total del presupuesto
function calcular_presupuesto() {
    // Leemos el precio del data-precio de la opción seleccionada del desplegable
    var precio_producto = Number($("#producto option:selected").data("precio"));

    // Leemos el número de meses de plazo y aplicamos un descuento
    var meses = Number($("#plazo").val());
    var porcentaje = 0;
    if (meses >= 7) {
        porcentaje = 0.10;
    } else if (meses >= 4) {
        porcentaje = 0.05;
    }
    var descuento = precio_producto * porcentaje;

    // Recorremos los checkboxes de extras con each y sumamos el precio de los marcados
    var total_extras = 0;
    $(".extra").each(function () {
        if ($(this).is(":checked")) {
            total_extras = total_extras + Number($(this).data("precio"));
        }
    });

    // Calculamos el precio total restando el descuento y sumando los extras
    var total = (precio_producto - descuento) + total_extras;

    // Mostramos el resultado en el output del formulario
    $("#presupuesto-total").text(total + " €");
}

// Cuando la página está cargada enganchamos los eventos change y calculamos el total inicial
$(document).ready(function () {

    // Usamos el evento change para recalcular al cambiar el producto o el plazo
    $("#producto").change(calcular_presupuesto);
    $("#plazo").change(calcular_presupuesto);

    // Enganchamos el mismo cálculo a cada checkbox de extras
    $(".extra").change(calcular_presupuesto);

    // Lamamos una vez al cargar para que el total empiece en su valor inicial
    calcular_presupuesto();

});
