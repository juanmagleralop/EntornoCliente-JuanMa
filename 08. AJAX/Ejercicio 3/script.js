var campo = document.getElementById("buscar");
var lista = document.getElementById("resultados");

// Al empezar, la lista está oculta
lista.style.display = "none";

// PASO 1 y 2: cada vez que se escribe un carácter, se hace la petición AJAX
campo.addEventListener("keyup", function () {
    var texto = campo.value.trim().toLowerCase();

    // Si el campo está vacío, se oculta la lista y no se busca nada
    if (texto == "") {
        lista.style.display = "none";
        return;
    }

    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function () {
        if (this.readyState == 4 && this.status == 200) {
            buscarPersonas(this, texto);
        }
    };
    xhttp.open("GET", "personal.xml", true);
    xhttp.send();
});

// PASO 2 y 3: recorrer el XML y rellenar el select con las coincidencias
function buscarPersonas(xml, texto) {
    var xmlDoc = xml.responseXML;
    var personas = xmlDoc.getElementsByTagName("persona");

    // Vaciamos el select antes de añadir los nuevos resultados
    lista.innerHTML = "";

    for (var i = 0; i < personas.length; i++) {
        var dni = personas[i].getAttribute("dni");
        var nombre = personas[i].getElementsByTagName("nombre")[0].childNodes[0].nodeValue;
        var apellido1 = personas[i].getElementsByTagName("apellido1")[0].childNodes[0].nodeValue;
        var apellido2 = personas[i].getElementsByTagName("apellido2")[0].childNodes[0].nodeValue;

        // Comparamos todo en minúsculas para que dé igual cómo se escriba
        if (dni.toLowerCase().includes(texto) ||
            nombre.toLowerCase().includes(texto) ||
            apellido1.toLowerCase().includes(texto) ||
            apellido2.toLowerCase().includes(texto)) {

            var opcion = document.createElement("option");
            opcion.textContent = dni + " - " + nombre + " " + apellido1 + " " + apellido2;
            lista.appendChild(opcion);
        }
    }

    // Si hay resultados se muestra la lista; si no, se oculta
    if (lista.options.length > 0) {
        lista.style.display = "block";
    } else {
        lista.style.display = "none";
    }
}

/*
// PASO 4: con doble clic se copia la persona al campo y se oculta la lista
lista.addEventListener("dblclick", function () {
    if (lista.selectedIndex != -1) {
        campo.value = lista.options[lista.selectedIndex].textContent;
        lista.style.display = "none";
    }
});

*/
