function calcularPi() {
    // Obtener el número de términos del input
    const numTerminos = parseInt(document.getElementById('numTerminos').value);
    let suma = 0;
    let denominador = 1;
    let signo = 1; // Empieza positivo

    // Bucle para sumar y restar términos de la serie
    for (let i = 0; i < numTerminos; i++) {
        // Sumar o restar el término actual: 4 / denominador
        suma += signo * (4 / denominador);
        
        // Preparar para el siguiente término
        denominador += 2; // Denominador impar:
        signo *= -1;      // Alternar el signo
    }

    // Mostrar el resultado en la página
    document.getElementById('resultado').textContent = `Aproximación de Pi con ${numTerminos} términos: ${suma}`;
}
