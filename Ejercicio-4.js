//En este ejercicio, aprenderás a utilizar operadores aritméticos y condicionales.
//Debes escribir un programa que:
//1. Solicite al usuario que ingrese un número entero.
//2. Determine si el número es par o impar.
//3. Muestre un mensaje indicando si el número es par o impar.

const prompt = require ("prompt-sync")( );

const num_user = parseFloat(prompt("Ingrese un número entero "));

const division = num_user%2;

if (division == 1){
    console.log("El número ingresado es impar :)");
}else{
    console.log("El número ingresado es par :)");
} 