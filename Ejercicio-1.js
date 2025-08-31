//En este ejercicio, practicarás el uso de variables y operadores aritméticos. Debes
//escribir un programa en JavaScript que:
//1. Solicite al usuario que ingrese un número cualquiera.
//2. Calcule el doble de ese número.
//3. Muestre el resultado en la consola.

const prompt = require ("prompt-sync")( );

const num_user = parseFloat(prompt("Ingrese un número"));

let multiplicacion = num_user * 2; 

console.log("El resultado de multiplicar ", num_user, "por 2 es: ", multiplicacion);