//Este ejercicio es ideal para familiarizarse con la manipulación de cadenas de
//texto y la función prompt(). Escribe un programa que:
//1. Solicite al usuario que ingrese su nombre.
//2. Muestre un saludo personalizado usando el nombre ingresado.

const prompt = require ("prompt-sync")( );

const user_name = prompt("Ingrese su nombre ");

const saludo = console.log("Hola", user_name,"estoy feliz de verte por acá :)");