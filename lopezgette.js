//1
let notas = [5, 7, 4, 8, 6, 9, 3, 2, 7, 4, 6, 8, 5];
let contador = 0
for (let i = 0; i < notas.length; i++) {
    sumaNotas += notas[i];
}

let promedio = sumaNotas / notas.length;
console.log("El promedio general del trimestre es: " + promedio)

//2

let numero = 1;
while (numero <= 10) {
   if (numero % 2 == 0)

   console.log(numero);
}

//3

let autos = ['gol', 'clio', 'polo', 'fiesta', 'HB20', 'palio'];
let contador = 0
for (let i = 0; i < autos.length; i++) {
    if (autos[i] == 'fiesta'){
        alert("El auto se encuentra en el listado en la posición " + autos[i])
    }
}

//4

let numeros = [10, 6, 77, 2, 5];
for (let i = 0; i < numeros.length; i++) {
    let cuadrado = numeros[i] ** numeros; 
}
console.log(cuadrado)