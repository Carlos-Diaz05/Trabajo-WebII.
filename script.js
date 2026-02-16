let repetir = "";
let eleccion = 0;
do {
    eleccion = parseInt(prompt("1 A.Triangulo, 2 A.Rectangulo, 3 P.Rectangulo, 4 Exprecion cuadratica"));
    switch (eleccion) {
        case 1:
            let base = prompt("Base del triangulo");
            let altura = prompt("Altura del triangulo");

            let area = base * altura / 2;

            console.log(area);
            break;
        case 2:
            let largo = prompt("Largo del rectangulo");
            let ancho = prompt("Ancho del rectangulo");

            let areaRectangulo = largo * ancho;

            alert(areaRectangulo);
            console.log(areaRectangulo);
            break;
        case 3:
            let largo2 = prompt("Largo del rectangulo");
            let ancho2 = prompt("Ancho del rectangulo");

            let perimetro = 2 * (largo2 * ancho2)

            alert(perimetro);
            console.log(perimetro);
            break;
        case 4:
            let x = prompt ("Seleccioina un valor para x");

            let y = (x * x) + (10 * x) + 9;

            alert(y);
            console.log(y);
            break;
        case 5:
            alert("Desarrollador: Carlos Antonio Diaz Osuna");
            break;
        default:
            alert("Opcion invalida");
            break;
    }
    repetir = prompt("Quieres hacer otra operacion?");
    if(repetir.toLowerCase() == 'no') {
        break
    }
} while (repetir.toLowerCase() == "si");