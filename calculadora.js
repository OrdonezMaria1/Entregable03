let num1 = 4;
let num2= 5;

operacion = "";

realizarOperacion = (num1, num2, operacion) => {
    if(operacion === "suma"){
        return num1 + num2;
    } else if(operacion === "resta"){
        return num1 - num2;
    } else if(operacion === "multiplicacion"){
        return num1 * num2;
    } else if(operacion === "division"){
        if(num2 !== 0){
            return "No se puede dividir entre 0";
        } else {
            return num1 / num2;
        }
    }else{
        return "Operacion no valida";
    }
}

salir = true;// Paso 4: Bucle para realizar múltiples operaciones
while (true) {
    // Pedimos datos al usuario
    let num1 = parseFloat(prompt("Ingrese el primer número:"));
    let num2 = parseFloat(prompt("Ingrese el segundo número:"));
    let operacion = prompt("Ingrese la operación (suma, resta, multiplicacion, division) o 'salir' para terminar:");

    if (operacion.toLowerCase() === "salir") {
        alert("¡Gracias por usar la calculadora!");
        break; // Sale del bucle
    }

    // Llamamos la función
    let resultado = realizarOperacion(num1, num2, operacion);

    // Mostramos resultado
    alert("El resultado es: " + resultado);
    let continuar = prompt("¿Desea realizar otra operación? (si/no):");
    if (continuar.toLowerCase() !== "si") {
        alert("¡Gracias por usar la calculadora!");
        break; // Sale del bucle si el usuario no quiere continuar
    }
}

