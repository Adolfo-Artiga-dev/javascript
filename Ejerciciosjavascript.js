let valor1 = 5;
if (valor1 % 2 === 0) {
    console.log("el valor es par");
}
else { 
    console.log("el valor es impar");
}
// ¿mayor de edad?
let edad = 15;
if (edad >= 18) {
    console.log("Eres mayor de edad"); 
}
else {
    console.log("Eres menor de edad"); 
}
// clasificador de notas 
let nota = 0;
if (nota >= 0 && nota <= 6) {
    console.log("Reprobado");
}
else if (nota >= 7 && nota <= 8) {
    console.log("Aprobado");
}
else if (nota >= 9 && nota <= 10) {
    console.log("excelente");
}
// Descuento segun su monto (con operadores logicos)
let monto = 10000;
let descuento = 0.2; // 20%

if (monto >= 10000 && descuento <= 0.2) {
    console.log("Tienes un descuento del 20%");
}
else if (monto >= 5000 && descuento <= 0.1) {
    console.log("Tienes un descuento del 10%");
}
else { 
    console.log("No tienes descuento");
}
//Acceso a un evento 
let edadevento = 20;
let tieneticket =true;
if (edadevento >= 18 && tieneticket === true) {
    console.log("Puedes ingresar al evento");
}
else if (edadevento < 18 || tieneticket === false) {
    console.log("No puedes ingresar al evento");
}
