// variables y tipos de datos

// ejercicio 1

let nombre = "Lorena"; // Crea una variable nombre
console.log(nombre);

let edad = 25; // Crea una variable nombre
console.log(edad);

//ejercicio 2

let esEstudiante = true;
if (esEstudiante) {
    console.log("eres estudiantes");
}
else {
    console.log("no eres estudiantes");
}

let sinvalor;
let valornulo = null;
console.log(sinvalor);
console.log(valornulo);

// 2. ingreso los datos por teclado
// ejercicio 1 - calcular edad
const prompt = require("prompt-sync")();

let anionacimiento = prompt("en que año naciste"); // calcular el año de nacimiento
let anioactual = new
Date().getUTCFullYear();
let año = anioactual - anionacimiento;
console.log("tiene" + edad + "años");

// ejercicio 2
let num1 = prompt("escribe el primer numero");
let num2 = prompt("escribe el segundo numero");

num1 = Number(num1);
num1 = Number(num2);

let suma = num1 + num2;
console.log("la suma es: " + suma);

// ejercicio 3
let edadUsuario = prompt("cuantos años tienes?");
edadUsuario = Number(edadUsuario);
if (edadUsuario >=18) {
    console.log("puedes entrar");
} else {
    console.log("no puedes entrar");
}






























