// 1 ejercicio-clase
/* 
Ingresar una operacion (+,-,/*) prompt
verificar si la operacion ingresada es valida
si es valida vamos a mostrar por alerta 'Operacion Valida
sino mostrar 'Operacion Invalida'
 */ 

/*
let operacion = prompt ('Ingresa una operacion (+,-,/,*)');

//Verificar si la operacion ingresada es valida
if(operacion === '+'|| operacion === '-'|| operacion === '/'|| operacion === '*'){
    alert('Operacion Valida');
}
//Si es valida vamos a mostrar por alerta 'Operacion Valida'
//Si no mostrar 'Operacion Invalida'
else{
    alert('Operacion Invalida');
}
*/

//2 ejercicio-clase
/* 
Solicitar un numero 
verificar si el numero es un numero
en caso de serlo decir 'es un numero'
en caso de no serlo decir 'numero invalido'

Pro tip: isNaN es una funcion a la que si le pasas un dato
te dice si es NaN
Pro tip: prompt retorna un string o null ( en caso de que el usuario de al boton de cancelar
isNaN(null) da false
isNan('') da false
*/

/* 
let numero = prompt ('Ingresa un Numero');
//verificar si el numero es un numero
if(isNaN (numero)){
    alert( 'numero invalido');
}
// en caso de no serlo decir 
else {
    alert('Es un numero');
} 
    */

//3 ejercicio-clase
/* 
solicitar 2 numeros y validarlos usando la condicion del enunciado 2
solicitar una operacion y validarlo usando la condicion del enunciado 1
en base al valor de operacion debera pasar lo siguiente:
'+' se sumaran los numeros y se mostrara por alerta
'-' se restaran los numeros y se mostrara por alerta
'*' se multiplicaran los numeros y se mostrara por alerta
'/' se dividiran los numeros y se mostrara por alerta

Aclaraciones
no se puede ejecutar la operacion si no se elegio la operacion valida
si se ingreso un numero incorrectamente tampoco se podra continuar la operacion

---> empieza el ejercicio
 */
/*
let numero1 = prompt ('Ingresa el primer numero'); 
if(!numero1||isNaN(numero1)) {
    alert('PRIMER NUMERO INVALIDO');
}
else {
    let numero2 = prompt ('Ingresa el segundo numero');
    if(!numero2 || isNaN(numero2)) {
        alert('SEGUNDO NUMERO INVALIDO');
    }

    else{
        numero1 = Number(numero1);
        numero2 = Number(numero2);
        let operacion = prompt ('Ingresa una operacion (+,-,/,*)');
        if(operacion !== '+'&& operacion !='sumar' && operacion !== '-'&& operacion !='restar' && operacion !== '/' && operacion !='dividir'&& operacion !== '*' && operacion !='multiplicar') {
            alert ('OPERACION INVALIDA');
        }
        else{ 
            if(operacion === '+' || operacion === 'sumar'){
                alert(numero1 + numero2);
            }
            if(operacion === '-' || operacion === 'restar') {
                alert(numero1 - numero2);
            }
            if(operacion === '/' || operacion === 'dividir') {
                alert (numero1 / numero2);
            }
            if(operacion === '*' || operacion === 'multiplicar') {
                alert(numero1 * numero2);
            }
        
        }
        
    }
}
*/

//4 ejercicio-clase
/* REFACTORIZAR
Nuestra calculadora pedira primero la operacion:
En base a la operacion deberiamos operar de la siguiente manera:

'+' , 'sumar'
- Pedir numero 1 y validar
- Pedir numero 2 y validar
- Hacer suma

'-' , 'restar'
- Pedir numero 1 y validar
- Pedir numero 2 y validar
- Hacer resta

'/' , 'dividir'
- Pedir numero 1 y validar
- Pedir numero 2 y validar
- Hacer division

'*' , 'multiplicar'
- Pedir numero 1 y validar
- Pedir numero 2 y validar
- Hacer multiplicacion

'iva':
- Pedir precio 1
- Pedir tipo de factura (puede ser 'A' o 'B') y validar
    - Calcular 21% sobre el precio 1
    - Si tipo_factura es 'A'
        - mostrar el valor del iva
        ej: el iva del producto es $21 y el precio del producto es $100
    - Si tipo_factura es 'B'
        -mostrar el valor del iva + precio    
        ej: precio del producto con iva incluido es $121

 */

let operacion = prompt('Ingrese la operación a realizar \n(+ o sumar)(- o restar)(/ o dividir) (* o multiplicar)(iva)');
if (
    operacion !== '+' &&
    operacion !== 'sumar' &&
    operacion !== '-' &&
    operacion !== 'restar' &&
    operacion !== '/' &&
    operacion !== 'dividir' &&
    operacion !== '*' &&
    operacion !== 'multiplicar'
) {
    alert('OPERACION INVALIDA');
}
else{
    let numero1 = prompt ('INGRESE EL PRIMER NUMERO');
    if(!numero1 || isNaN (numero1)){
        alert('Numero 1 Invalido')
    }
    else{
    let numero2 = prompt( 'INGRESE EL SEGUNDO NUMERO')    
    if(!numero2 || isNaN(numero2)){
        alert('Numero 2 invalido')
    }
        

        else {

            // CONVERTIR
            numero1 = Number(numero1);
            numero2 = Number(numero2);

            // SUMA
            if (operacion === '+' || operacion === 'sumar') {
                alert('El resultado de la suma es:'+ (numero1 + numero2));
            }

            // RESTA
            if (operacion === '-' || operacion === 'restar') {
                alert(numero1 - numero2);
            }

            // DIVIDIR
            if (operacion === '/' || operacion === 'dividir') {
                alert(numero1 / numero2);
            }

            // MULTIPLICAR
            if (operacion === '*' || operacion === 'multiplicar') {
                alert(numero1 * numero2);
            }
            }
        }
        
    }












/* EJERCICIO PRACTICA 1)
✔ Pedir 2 números al usuario.
✔ Validar que ambos sean números válidos (no vacíos, no letras, no null).
✔ Luego pedir una operación, pero estas opciones:

"mayor" → mostrar cuál número es mayor

"menor" → mostrar cuál número es menor

"igual" → mostrar si los números son iguales

✔ Validar que la operación sea una de esas 3.
✔ Si la operación es inválida, mostrar error.
✔ Si los números son inválidos, también mostrar error.



let numero1 = prompt ('Ingrese el primer un numero');
if(!numero1 ||isNaN(numero1)){
alert('NUMERO 1 INVALIDO');
}
else{
    let numero2 = prompt ('Ingrese el segundo numero');
    if(!numero2 || isNaN(numero2)){
        alert('NUMERO 2 INVALIDO')
    }
    else{
        numero1 = Number (numero1);
        numero2 = Number (numero2);

        let operacion = prompt ('Ingrese una operacion (>,<,=)');
        if(operacion !== '>' && operacion !== '<' && operacion !== '=' ){
                alert('OPERACION INVALIDA')
        }
        else{
            if(operacion === '>') {
                alert(numero1 > numero2);
            }
            if(operacion === '<'){
                alert(numero1 < numero2);
            }
            if(operacion === '='){
                alert(numero1 === numero2)
            }

        }
            
        }
}

 */

//EJERCICIO PRACTICA 2
/* 
✔ Paso 1
Pedir al usuario un número
(validarlo igual que antes: no vacío, no letras, no null).

✔ Paso 2
Pedir otro número
(validarlo igual que el primero).

✔ Paso 3
Pedir una operación entre estas:

"par" → debe mostrar si ambos números son pares
"impar" → debe mostrar si ambos números son impares
"comparar" → debe mostrar cuál número es mayor

✔ Paso 4
Validar que la operación sea válida.
Si es inválida → mostrar error.

✔ Paso 5
Según la operación elegida:

"par" → mostrar true/false según si los 2 son pares
"impar" → mostrar true/false según si los 2 son impares
"comparar" → mostrar cuál número es mayor (o si son iguales)


let numero1 = prompt ('Ingrese un primer numero');
if(!numero1 || isNaN(numero1)){
    alert('NUMERO 1 INVALIDO');
}
else{
    let numero2 = prompt ('Ingrese un segundo numero');
    if(!numero2 || isNaN(numero2))
    alert('NUMERO INVALIDO')

    else{
        numero1 = Number (numero1);
        numero2 = Number (numero2);

    let operacion = prompt ('Ingrese una operacion (par,impar,mayor)');
    if(operacion !== 'par' && operacion !== 'impar' && operacion !== 'mayor') {
        alert('OPERACION INVALIDA');
    }  
    else{
        if(operacion === 'par'){
            alert( (numero1 % 2 === 0) && (numero2 % 2 === 0) );
        }
        if(operacion ==='impar'){
            alert( (numero1 % 2 !== 0) && (numero2 % 2 !== 0) );
        }
        if(operacion === "mayor"){
            alert (numero1 > numero2 );
        }
        }

    }
}
*/

/* EJERCICIO PRACTICA 3
1️⃣ Pedir un número al usuario.
Validarlo (no vacío, no texto, no null).

2️⃣ Pedir otro número.
Validarlo igual que el primero.

3️⃣ Pedir una operación entre estas dos opciones:

"positivo"

"negativo"

4️⃣ Si la operación es "positivo"
→ mostrar si los dos números son mayores que 0.

5️⃣ Si la operación es "negativo"
→ mostrar si los dos números son menores que 0.

6️⃣ Si la operación no es ninguna de esas dos
→ mostrar “OPERACION INVALIDA”.


let numero1 = prompt ('Ingrese un numero');
if(!numero1 || isNaN(numero1)){
    alert('NUMERO 1 INVALIDO')
}
else{
    let numero2 = prompt ('Ingrese otro numero');
    if(!numero2 || isNaN(numero2)){
        alert('NUMERO 2 INVALIDO')
    }

    else{   
    numero1 = Number (numero1)
    numero2 = Number (numero2)

    let operacion = prompt ('Ingrese la operacion (positivo,negativo,invalida)');
    if(operacion !== 'positivo' && operacion !== 'negativo'){
        alert('OPERACION INVALIDA')
    }
    else{
        if(operacion === "positivo" ){
            alert(numero1 > 0 && numero2 > 0);
        }
        if(operacion === "negativo"){
            alert(numero1 < 0 && numero2 < 0);
        }
    }
        }

}
 */


















