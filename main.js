function buscar() {
    // Capturar datos básicos
    let nom = document.getElementById("nom").value;
    let cc = document.getElementById("cc").value;
    let nfac = document.getElementById("nfac").value;
    let fecha = document.getElementById("fecha").value;

    // Procesar Plato
    let p = parseInt(document.getElementById("p").value) || 0;
    let cantp = parseInt(document.getElementById("cantp").value) || 0;
    let vuplato = parseFloat(document.getElementById("vuplato").value) || 0;

    let nombrePlato = "";
    switch (p) {
        case 1: nombrePlato = "Corriente"; break;
        case 2: nombrePlato = "Bandeja Paisa"; break;
        case 3: nombrePlato = "Carne de res asada"; break;
        case 4: nombrePlato = "Carne de cerdo asada"; break;
        default: nombrePlato = "No seleccionado";
    }

    let subtotalPlato = cantp * vuplato;
    let ivaPlato = subtotalPlato * 0.19;

    // Procesar Bebida
    let b = parseInt(document.getElementById("b").value) || 0;
    let cantb = parseInt(document.getElementById("cantb").value) || 0;
    let vubebida = parseFloat(document.getElementById("vubebida").value) || 0;

    let nombrebebida = "";
    switch (b) {
        case 1: nombrebebida = "Jugo natural"; break;
        case 2: nombrebebida = "Gaseosa"; break;
        case 3: nombrebebida = "Agua"; break;
        case 4: nombrebebida = "Cerveza"; break;
        default: nombrebebida = "No seleccionado";
    }

    let subtotalBebida = cantb * vubebida;
    let ivaBebida = subtotalBebida * 0.19;

    // Totales Generales
    let total = (subtotalPlato + ivaPlato) + (subtotalBebida + ivaBebida);

    // Renderizar Factura
    let factura = `*************************************************
Menu restaurante si te la comes
*************************************************
# Factura: ${nfac} fecha: ${fecha}
*************************************************
********* Datos Del Cliente *********************
nombre del cliente: ${nom}
cedula del cliente: ${cc}
********* Datos Del producto ********************
Producto: ${nombrePlato}
Cantidad: ${cantp}
$ unitario: $ ${vuplato}
subtotal: $ ${subtotalPlato}
iva: $ ${ivaPlato} (19%)
*************************************************
********* Datos Del producto ********************
Producto: ${nombrebebida}
Cantidad: ${cantb}
$ unitario: $ ${vubebida}
subtotal: $ ${subtotalBebida}
iva: $ ${ivaBebida} (19%)
Total a pagar: $ ${total} pesos
*************************************************`;

    document.getElementById("resultadoFactura").innerText = factura;
}
