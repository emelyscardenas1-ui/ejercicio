let totalVentas = 0;
let resumen = "";
let continuar = "si";

while (continuar == "si") {

    let cliente = prompt("Ingrese el nombre del cliente");

    let opcion = prompt(
        "Seleccione un servicio:\n" +
        "1. Tiquete Aéreo\n" +
        "2. Hotel\n" +
        "3. Alquiler de Vehículo\n" +
        "4. Pasadía Turístico"
    );

    let nombreServicio = "";
    let precio = 0;
    let cantidad = 0;

    if (opcion == "1") {

        let destino = prompt(
            "Destino:\n" +
            "1. Colombia - $2.500.000\n" +
            "2. México - $3.200.000\n" +
            "3. España - $5.500.000\n" +
            "4. Estados Unidos - $6.800.000"
        );

        cantidad = parseInt(prompt("Cantidad de tiquetes"));

        if (destino == "1") {
            nombreServicio = "Tiquete Aéreo Colombia";
            precio = 2500000;
        } else if (destino == "2") {
            nombreServicio = "Tiquete Aéreo México";
            precio = 3200000;
        } else if (destino == "3") {
            nombreServicio = "Tiquete Aéreo España";
            precio = 5500000;
        } else if (destino == "4") {
            nombreServicio = "Tiquete Aéreo Estados Unidos";
            precio = 6800000;
        } else {
            alert("Destino inválido");
            continuar = prompt("¿Desea registrar otra venta? si / no");
            continue;
        }

    } else if (opcion == "2") {

        let hotel = prompt(
            "Hotel:\n" +
            "1. Estándar - $500.000\n" +
            "2. Premium - $900.000\n" +
            "3. Lujo - $1.500.000"
        );

        cantidad = parseInt(prompt("Cantidad de noches"));

        if (hotel == "1") {
            nombreServicio = "Hotel Estándar";
            precio = 500000;
        } else if (hotel == "2") {
            nombreServicio = "Hotel Premium";
            precio = 900000;
        } else if (hotel == "3") {
            nombreServicio = "Hotel Lujo";
            precio = 1500000;
        } else {
            alert("Opción inválida");
            continuar = prompt("¿Desea registrar otra venta? si / no");
            continue;
        }

    } else if (opcion == "3") {

        let vehiculo = prompt(
            "Vehículo:\n" +
            "1. Carro - $600.000/día\n" +
            "2. Moto - $300.000/día"
        );

        cantidad = parseInt(prompt("Cantidad de días"));

        if (vehiculo == "1") {
            nombreServicio = "Alquiler de Carro";
            precio = 600000;
        } else if (vehiculo == "2") {
            nombreServicio = "Alquiler de Moto";
            precio = 300000;
        } else {
            alert("Opción inválida");
            continuar = prompt("¿Desea registrar otra venta? si / no");
            continue;
        }

    } else if (opcion == "4") {

        let pasadia = prompt(
            "Pasadía:\n" +
            "1. Cartagena - $400.000\n" +
            "2. Santa Marta - $350.000"
        );

        cantidad = parseInt(prompt("Cantidad de personas"));

        if (pasadia == "1") {
            nombreServicio = "Pasadía Cartagena";
            precio = 400000;
        } else if (pasadia == "2") {
            nombreServicio = "Pasadía Santa Marta";
            precio = 350000;
        } else {
            alert("Destino inválido");
            continuar = prompt("¿Desea registrar otra venta? si / no");
            continue;
        }

    } else {
        alert("Servicio inválido");
        continuar = prompt("¿Desea registrar otra venta? si / no");
        continue;
    }

    if (cliente == "" || cantidad <= 0) {
        alert("Datos incorrectos");
        continuar = prompt("¿Desea registrar otra venta? si / no");
        continue;
    }

    let subtotal = precio * cantidad;
    totalVentas = totalVentas + subtotal;

    resumen = resumen +
        "<p><strong>Cliente:</strong> " + cliente + "<br>" +
        "<strong>Servicio:</strong> " + nombreServicio + "<br>" +
        "<strong>Asesor:</strong> Emelys Cardenas<br>" +
        "<strong>Total:</strong> $" + subtotal + "</p><hr>";

    continuar = prompt("¿Desea registrar otra venta? si / no");
}

document.write("<h2>Resumen de Ventas - TravelWorld Experience</h2><hr>");
document.write(resumen);
document.write("<h3>Total vendido: $" + totalVentas + "</h3>");