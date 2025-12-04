function iniciarCalculadora() {
    let operacion = "";

    while (operacion !== "salir") {

        operacion = prompt("Ingrese la operación (suma, resta, multiplicacion, division o salir):");

        if (operacion === "salir") {
            alert("Gracias por usar la calculadora. Y recuerda que el valor de pi es aproximadamente 3.14159.");
            break;
        }

        let num1 = Number(prompt("Ingrese el primer número:"));
        let num2 = Number(prompt("Ingrese el segundo número:"));

        let resultado = realizarOperacion(num1, num2, operacion);

        alert("Resultado: " + resultado);
    }
}

function realizarOperacion(num1, num2, operacion) {

    if (operacion === "division" && num2 === 0) {
        return "Error: No se puede dividir entre cero";
    }

    if (operacion === "suma") {
        return num1 + num2;

    } else if (operacion === "resta") {
        return num1 - num2;

    } else if (operacion === "multiplicacion") {
        return num1 * num2;

    } else if (operacion === "division") {
        return num1 / num2;

    } else {
        return "Error: Operación inválida";
    }
}