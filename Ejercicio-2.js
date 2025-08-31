//En este ejercicio, practicarás el uso de condicionales (if, else). Escribe un
//programa en JavaScript que:
//1. Pida al usuario que ingrese un número.
//2. Verifique si el número es positivo, negativo o igual a cero.
//3. Muestre un mensaje indicando cuál es el caso.

const prompt = require ("prompt-sync")( );

const num_user = parseFloat(prompt("Ingrese un número entero "));

if (num_user >0){
    console.log("El número ingresado ens positivo");
}else if (num_user<0){
    console.log("El número ingresado es negativo");
}else{
    console.log("El número ingresado es cero.");
}