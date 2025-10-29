

// implementar la funciona sumArr que recibe un arreglo de numeros y retorna 
// la suma de todos los elementos del arreglo
function sumaArr(arr) {
    var total = arr.reduce((acc, elemento)=>acc+elemento,0);
    return total;
}




// implementar la funcion mayores que recibe un arreglo de numeros [33,44,33,32,21 ] y un numero
// y retorna un arreglo con los elementos que son mayores al numero recibido

function mayores(arr, num) {
   var mayoresQue = arr.filter((elemento)=> elemento>num);
   return mayoresQue;
}


// Tenemos el siguiente array de objetos
// const personas = [
//     { nombre: 'Juan', edad: 20 },
//     { nombre: 'Ana', edad: 15 },
//     { nombre: 'Pedro', edad: 30 },
//     { nombre: 'Maria', edad: 25 },
//     { nombre: 'Luis', edad: 10 },
//     { nombre: 'Laura', edad: 40 },
// ]
// Implementar la funcion mayoresEdad que recibe el  arreglo anterior 
//  de personas y un numero y que nos de otro arreglo con las personas 
// que son mayores al numero recibido

function mayoresEdad(personas, num) {
   var mayoresEdadQue = personas.filter((elemento)=> elemento.edad > num);
 
   return mayoresEdadQue;
}


// con el arreglo anterior calcular la media de las edades de las personas
// a la funcion mediaEdad le llega el arreglo de personas y retorna la media de las edades
function mediaEdad(personas) {
var total = personas.reduce((acc, elemento)=>acc+elemento.edad,0);
var media = total / personas.length;
return media;
}


// implementar la function mayores o iguales a la media usando el array anterior.
function mayoresIgualMedia(personas) {
var total = personas.reduce((acc, elemento)=>acc+elemento.edad,0);
var media = total / personas.length;
var mayoresEdadQue = personas.filter((elemento)=> elemento.edad >= media);
return mayoresEdadQue;
}



module.exports = {
    sumaArr,
    mayores,
    mayoresEdad,
    mediaEdad,
    mayoresIgualMedia
};
// 