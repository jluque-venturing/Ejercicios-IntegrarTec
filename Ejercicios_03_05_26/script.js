/*# Ejercicios JavaScript (Métodos de array)

## Ejercicio 1
> Haga una función que elimine el primer elemento del arreglo.*/
function deleteFirstElement (myArray) {
    return myArray.toSpliced(0,1);
}

/* ## Ejercicio 2
> Haga una función que solo reciba arreglos con más de 5 elementos y luego elimine los últimos 3. En caso de recibir un arreglo de 
menos de 5 elementos, mostrar en pantalla un mensaje de error. */
function deleteLastThreeFromFive(myArray) {
    if (myArray.length > 5) {
        return myArray.slice(0, -3);
    } else {
        console.error("Su arreglo tiene menos de 5 elementos");
    }
}

/* ## Ejercicio 3
> Haga una función que reciba un arreglo y un número. Tenemos que sumarle dicho número a cada elemento del arreglo y 
devolver el arreglo modificado. */
function addToArray (num, myArray) {
    const result = []
    myArray.forEach(element => {
        result.push(element + num);        
    });
    return result;
}

/* ## Ejercicio 4
> Haga una función que reciba un número y devuelva un arreglo que tenga el tamaño del número recibido.
> El contenido del arreglo deben ser números desde el 1 hasta el número recibido. (1 a n) */
function createNumberedArray(num) {
    const myArray = [];
    for (let i = 0; i < num ; i++) {
        myArray.push(i+1);
    }
    return myArray;
}

/* ## Ejercicio 5
> Hay un arreglo con varios números donde todos son iguales excepto uno. Haga una función que encuentre qué número es el distinto.
findUniq([1,1,1,1,1,2,1,1,1])  # return (2) */
function findUniq(myArray) {
    const copyArray = myArray.toSorted((a,b) => a - b);
    const comparator = copyArray[1]; // Si hay uno distinto al resto, asumo que el array tiene más de dos números
    const firstElement = copyArray[0];
    const lastElement = copyArray.pop();
    return comparator === firstElement ? lastElement : firstElement;
}

/* ## Ejercicio 6
> Dado un arreglo de números enteros, encuentre y devuelva el valor de la menor suma posible entre ellos.
minSum([7,4,2,3])  # return (5) */
function minSum(myArray) {
    const copyArray = myArray.toSorted((a,b) => a - b);
    return copyArray[0] + copyArray[1];
}

/* ## Ejercicio 7
> Dado un arreglo de números enteros, encuentre el mayor producto posible entre dos números adyacentes y devuelva el valor de dicho producto.
maxAdjacentElementsProduct([9,5,10,2,24,-1])  # return (50)
# 5 * 10 = 50 */
function maxAdjacentElementsProduct(myArray) {
    let greatest = myArray[0] * myArray[1];
    for (let i = 1; i < myArray.length ; i++) {
        let result = myArray[i-1] * myArray[i];
        if (result > greatest) greatest = result;
    }
    return greatest;
}

/* ## Ejercicio 8
> Tenemos un grupo de ovejas amenazadas por un lobo y necesitamos saber a cuál se está por comer.
> Consideramos que tenemos a las ovejas y al lobo en un arreglo y que en ese mismo consideramos al último elemento como el primero.
> **Consideración**: El lobo solo puede comer a la oveja que tiene a su derecha.

warnTheSheep(["sheep", "sheep", "sheep", "wolf", "sheep"])
# "Hey! Oveja numero 1! El lobo esta cerca!"

warnTheSheep(["sheep", "sheep", "sheep", "wolf"])
# "No sigas comiendo ovejas!" */

function warnTheSheep(sheeps) {
    const normalizedSheeps = sheeps.map(s => s.toLowerCase()).toReversed();
    let wolfUbication = normalizedSheeps.indexOf('wolf');
    const copyArray = sheeps
    console.log(sheeps);
    while (wolfUbication !== 0) {
        console.log(`Hey! Oveja numero ${wolfUbication}! El lobo esta cerca!`)
        copyArray.pop()
        console.log('\n')
        console.log(copyArray)
        normalizedSheeps.splice(0,1)
        wolfUbication = normalizedSheeps.indexOf('wolf');
    }
    console.log("No sigas comiendo ovejas!");
}