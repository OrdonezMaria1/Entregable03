function realizarOperacion(num1, num2, operacion) {
    if (operacion === "suma") {
        return num1 + num2;
    } else if (operacion === "resta") {
        return num1 - num2;
    } else if (operacion === "multiplicacion") {
        return num1 * num2;
    } else if (operacion === "division") {
        if (num2 === 0) {
            return "Error: No se puede dividir entre 0";
        }
        return num1 / num2;
    } else {
        return "Operación no válida";
    }
}

function calcular() {
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    let operacion = document.getElementById("operacion").value;

    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById("resultado").textContent = "⚠️ Ingrese ambos números";
        return;
    }

    let resultado = realizarOperacion(num1, num2, operacion);
    document.getElementById("resultado").textContent = resultado;
}

function otraOperacion() {
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("resultado").textContent = "--";
    document.getElementById("operacion").selectedIndex = 0;
}

function salir() {
    document.getElementById("calculadora").style.display = "none";
    document.getElementById("mensaje-salida").style.display = "block";
}