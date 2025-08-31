//Este ejercicio te ayudará a practicar la entrada de datos y el uso de operadores
//aritméticos. Escribe un programa que:
//1. Pida al usuario que ingrese dos números.
//2. Sume ambos números.
//3. Muestre el resultado de la suma.

const prompt = require ("prompt-sync")( );

const num_user1 = parseFloat(prompt("Ingrese un número "));

const num_user2 = parseFloat(prompt("Ingrese otro número "));

const suma = num_user1+num_user2;

console.log("La suma entre ", num_user1, "y ",num_user2, "es :", suma);