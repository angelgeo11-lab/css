// 1. Busca el botón y la lista
let boton = document.querySelector("button");
let lista = document.querySelector("ul");

// 2. Cuando le den clic...
boton.addEventListener("click", () => {
    // 3. Pregunta el nombre y el recado
    let nombre = prompt("¿Cuál es tu nombre?");
    let texto = prompt("Escribe tu recado");

    // 4. Si escribió algo y no canceló, agrégalo a la lista
    if (nombre && texto) {
        lista.innerHTML += "<li><b>" + nombre + ":</b> " + texto + "</li>";
    }
});