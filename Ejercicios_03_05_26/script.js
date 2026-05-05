/*# Ejercicios JavaScript (Métodos de array)

## Ejercicio 1
> Haga una función que elimine el primer elemento del arreglo.*/
function eliminarPrimerElemento (miArray) {
    miArray.splice(0,1);
    return miArray
}

/* ## Ejercicio 2
> Haga una función que solo reciba arreglos con más de 5 elementos y luego elimine los últimos 3. En caso de recibir un arreglo de 
menos de 5 elementos, mostrar en pantalla un mensaje de error. */
function eliminarTresDeCinco(miArray) {
    if (miArray.length > 5) {
        const remanente = miArray.slice(0, -3);
        return remanente
    } else {
        console.error("Su arreglo tiene menos de 5 elementos");
    }
}

/* ## Ejercicio 3
> Haga una función que reciba un arreglo y un número. Tenemos que sumarle dicho número a cada elemento del arreglo y 
devolver el arreglo modificado. */
function sumarAlArray (num, miArray) {
    const total = []
    miArray.forEach(elemento => {
        total.push(elemento + num);        
    });
    return total;
}

/* ## Ejercicio 4
> Haga una función que reciba un número y devuelva un arreglo que tenga el tamaño del número recibido.
> El contenido del arreglo deben ser números desde el 1 hasta el número recibido. (1 a n) */
function crearArrayNumerado(num) {
    const miArray = [];
    for (let i = 0; i < num ; i++) {
        miArray.push(i+1);
    }
    return miArray;
}

/* ## Ejercicio 5
> Hay un arreglo con varios números donde todos son iguales excepto uno. Haga una función que encuentre qué número es el distinto.
findUniq([1,1,1,1,1,2,1,1,1])  # return (2) */
function findUniq(miArray) {
    miArray.sort((a,b) => a - b);
    const comparador = miArray[1]; // Si hay uno distinto al resto, asumo que el array tiene más de dos números
    const primero = miArray[0];
    const ultimo = miArray.pop();
    return comparador === primero ? ultimo : primero;
}

/* ## Ejercicio 6
> Dado un arreglo de números enteros, encuentre y devuelva el valor de la menor suma posible entre ellos.
minSum([7,4,2,3])  # return (5) */
function minSum(miArray) {
    miArray.sort((a,b) => a - b);
    return miArray[0] + miArray[1];
}

/* ## Ejercicio 7
> Dado un arreglo de números enteros, encuentre el mayor producto posible entre dos números adyacentes y devuelva el valor de dicho producto.
maxAdjacentElementsProduct([9,5,10,2,24,-1])  # return (50)
# 5 * 10 = 50 */
function maxAdjacentElementsProduct(miArray) {
    let mayor = miArray[0] * miArray[1];
    for (let i = 1; i < miArray.length ; i++) {
        let producto = miArray[i-1] * miArray[i];
        if (producto > mayor) mayor = producto;
    }
    return mayor;
}

/* ## Ejercicio 8
> Tenemos un grupo de ovejas amenazadas por un lobo y necesitamos saber a cuál se está por comer.
> Consideramos que tenemos a las ovejas y al lobo en un arreglo y que en ese mismo consideramos al último elemento como el primero.
> **Consideración**: El lobo solo puede comer a la oveja que tiene a su derecha.

warnTheSheep(["sheep", "sheep", "sheep", "wolf", "sheep"])
# "Hey! Oveja numero 1! El lobo esta cerca!"

warnTheSheep(["sheep", "sheep", "sheep", "wolf"])
# "No sigas comiendo ovejas!" */

function warnTheSheep(ovejas) {
    const ovejasNormalizadas = ovejas.map(s => s.toLowerCase()).reverse();
    const ubicacionLobo = ovejasNormalizadas.indexOf('wolf');
    if (ubicacionLobo === 0) {
        console.log("No sigas comiendo ovejas!");
    } else {
        console.log(`Hey! Oveja numero ${ubicacionLobo}! El lobo esta cerca!`)
    }
}