//Proyecto: Plataforma Interactiva de Operaciones Matemáticas.
//DATOS
//Arreglo de objetos que almacena el historial de operaciones efectuadas. 
const historialOperaciones = [];

//Objeto para agrupar las operaciones matemáticas básicas.
const calculadora = {
    sumar: (a, b) => a + b,
    restar: (a, b) => a - b,
    multiplicar: (a, b) => a * b,
    dividir: (a, b) => b === 0 ? "Error: División por cero" : a / b
};

//FUNCIONES 
/**
 * Valida si la entrada del usuario es un número válido.
 * @param {string} mensaje - Mensaje para el prompt.
 * @returns {number} - Número validado
 */
function solicitarNumero(mensaje) {
    let numero;
    while (true) {
        let entrada = prompt(mensaje);
        //Validación
        if (entrada !== null && entrada.trim() !== "" && !isNaN(entrada)) {
            numero = parseFloat(entrada);
            break;
        }
        alert("Error: Por favor, ingrese un número válido.");
    }
    return numero;
}
/**
 * Realiza la operación seleccionada y registra el resultado en el historial.
 * @param {string} operacion - Tipo de operación ('suma', 'resta', 'multiplicacion', 'division').
 */
function ejecutarOperacion(operacion) {
    console.log(`\n--- Iniciando Operación: ${operacion.toUpperCase()} ---`);
    let num1 = solicitarNumero("Ingrese el primer número:");
    let num2 = solicitarNumero("Ingrese el segundo número:");
    let resultado;

    //Control condicional para determinar la operación a realizar.
    switch (operacion) {
        case 'suma':
            resultado = calculadora.sumar(num1, num2);
            break;
        case 'resta':
            resultado = calculadora.restar(num1, num2);
            break;
        case 'multiplicacion':
            resultado = num1 * num2; // Operación directa
            break;
        case 'division':
            resultado = calculadora.dividir(num1, num2);
            break;
        default:
            resultado = "Operación no reconocida";
    }

    //Mostrar resultados.
    let mensajeResultado = `El resultado de la ${operacion} entre ${num1} y ${num2} es: ${resultado}`;
    alert(mensajeResultado);
    console.log(mensajeResultado);

    //Almacena los datos en un objeto y agrega al arreglo de historialOperaciones.
    historialOperaciones.push({
        id: historialOperaciones.length + 1,
        operacion: operacion,
        operando1: num1,
        operando2: num2,
        resultado: resultado,
        exitoso: typeof resultado === 'number'
    });
}

//Muestra en la consola el historial de todas las operaciones guardadas.
function mostrarHistorial() {
    console.log("\n--- HISTORIAL DE OPERACIONES ---");
    if (historialOperaciones.length === 0) {
        console.log("No se han realizado operaciones en esta sesión.");
        return;
    }

    //Uso de forEach para iterar sobre el historial y mostrar cada registro.
    historialOperaciones.forEach((registro) => {
        console.log(`[Registro #${registro.id}] ${registro.operacion.toUpperCase()}: ${registro.operando1} y ${registro.operando2} = ${registro.resultado} (Estado: ${registro.exitoso ? 'OK' : 'ERROR'})`);
    });
}

/**
 * Función que inicia el menú de la aplicación.
 */
function iniciarAplicacion() {
    // Mensaje de bienvenida inicial
    console.log("¡Bienvenido a mi Plataforma Interactiva!");
    alert("Bienvenido a la aplicación. Abra la consola para ver los reportes.");

    let continuar = true;

    // Estructura de repetición para mantener la aplicación activa
    while (continuar) {
        let opcion = prompt(
            "Seleccione una opción:\n" +
            "1. Realizar Suma\n" +
            "2. Realizar Resta\n" +
            "3. Realizar Multiplicación\n" +
            "4. Realizar División\n" +
            "5. Ver Historial en Consola\n" +
            "6. Salir"
        );

        if (opcion === null || opcion === "6") {
            continuar = false;
            let mensajeDespedida = "Gracias por utilizar la plataforma interactiva. ¡Hasta pronto!";
            alert(mensajeDespedida);
            console.log("\n" + mensajeDespedida);
        } else if (opcion === "1") {
            ejecutarOperacion('suma');
        } else if (opcion === "2") {
            ejecutarOperacion('resta');
        } else if (opcion === "3") {
            ejecutarOperacion('multiplicacion');
        } else if (opcion === "4") {
            ejecutarOperacion('division');
        } else if (opcion === "5") {
            mostrarHistorial();
        } else {
            alert("Opción no válida. Por favor, elija un número del 1 al 6.");
        }
    }
}

//Ejecución automática al cargar el archivo.
iniciarAplicacion();