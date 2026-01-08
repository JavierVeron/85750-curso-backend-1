// Operador ** (potencia)
/* const numeros = [1, 2, 3, 4];
const numerosPotencia = numeros.map((item, indice) => item ** indice);
console.log(numerosPotencia); */

// Array includes (sirve para verificar si existe un elemento en un array simple)
/* const nombres = ["lautaro", "agustin", "maria", "jerlib"]; */
// Como saber si existe un elemento en el array
// Opción #1
/* let valorBuscado = "maria";
let encontrado = false;

nombres.forEach(item => {
    if (item == valorBuscado) {
        encontrado = true;
    }
})

console.log(encontrado ? "Se encontró el valor" : "No, no se encontró el valor!"); */

// Simplificación con includes
/* encontrado = nombres.includes("maria");
console.log(encontrado ? "Se encontró el valor" : "No, no se encontró el valor!"); */


// Object con sus métodos entries, keys y values
/* const producto = {id:1, nombre:"Coca Cola", precio:3500, categoria:"gaseosas"};
console.log("Clave/Valor:");
console.log(Object.entries(producto));
console.log("Claves:");
console.log(Object.keys(producto));
console.log("Valores:");
console.log(Object.values(producto)); */

// Método reduce
/* const productos = [
    {id:1, nombre:"Coca Cola", precio:3500, categoria:"gaseosas"},
    {id:2, nombre:"Coca Cola Zero", precio:3400, categoria:"gaseosas diet"},
    {id:3, nombre:"Pepsi", precio:3400, categoria:"gaseosas"},
    {id:4, nombre:"Pepsi Max", precio:3300, categoria:"gaseosas diet"}
];
let total = productos.reduce((acum, item) => acum += item.precio, 0);
console.log("Total: $" + total); */


// Operador Spread y Operador Rest
// Operador Spread con Objetos
/* const producto = {id:1, nombre:"Coca Cola 2 LT", precio:3500, categoria:"gaseosas"};
const producto2 = {nombre:"Sprite", ...producto, marca:"Coca Cola"};
console.log(producto2); */

// Operador Spread con Arrays
/* const nombres = ["lautaro", "agustin", "maria", "jerlib"];
const nombres2 = ["lucas", ...nombres];
console.log(nombres2); */
/* const nombresM = ["lautaro", "agustin", "jerlib"];
const nombresF = ["maria", "laura", "natalia"];
const nombresMix = [...nombresF, ...nombresM];
console.log(nombresMix); */

// Para intercalar elementos
/* const nombresMix2 = [];

for(let i=0; i<nombresF.length; i++) {
    nombresMix2.push(nombresM[i]);
    nombresMix2.push(nombresF[i]);
}

console.log(nombresMix2); */


// Desafio
const objetos = [
	{
		manzanas:3,
		peras:2,
		carne:1,
		jugos:5,
		dulces:2
	},
	{
		manzanas:1,
		sandias:1,
		huevos:6,
		jugos:1,
		panes:4
	}
];
//console.log(objetos);

const tipoProductos = [];
let totalProductosVendidos = 0;

// Crear un array con los tipos de productos
/* objetos.forEach(item => {
    Object.keys(item).forEach(item2 => {
        if (!tipoProductos.includes(item2)) {
            tipoProductos.push(item2);
        }
    })
})

console.log(tipoProductos); */

// Obtener el total de Productos vendidos
/* objetos.forEach(item => {
    Object.values(item).forEach(item2 => {
        totalProductosVendidos += item2;
    })
})

console.log(totalProductosVendidos); */


// Dynamic Import
/* async function ejemploImport() {
    const {Calculadora, Mate} = await import("./calculadora.js");
    const calcu = new Calculadora();
    const mat = new Mate();
    console.log("Sumar: " + calcu.sumar(10, 40));
    console.log("Potencia: " + mat.potencia(2, 3));
}

ejemploImport(); */


// Método trim
/* let texto = "  hola  ";
console.log(texto + " => Total: " + texto.length);
console.log(texto.trim() + " => Total: " + texto.trim().length);
console.log(texto.trimStart() + " => Total: " + texto.trimStart().length);
console.log(texto.trimEnd() + " => Total: " + texto.trimEnd().length); */

// Método flat
/* const numeros = [1, 2, [3, [4, [5, 6]]]];
console.log(numeros);
console.log(numeros.flat(1));
console.log(numeros.flat(2));
console.log(numeros.flat(3)); */


// Operador Nullish
/* let variablePrueba = 0
let variableOR = variablePrueba || "valor inválido!";
let variableNullish = variablePrueba ?? "valor inválido!";
console.log(variableOR);
console.log(variableNullish); */

// Variable Privada en Clases
/* class Persona {
    #nombreCompleto //Propiedad Privada
    constructor(valor1, valor2) {
        this.nombre = valor1;
        this.apellido = valor2;
        this.#nombreCompleto = this.apellido + ", " + this.nombre;
    }

    obtenerNombreCompleto() {
        return this.#nombreCompleto;
    }
}

const persona1 = new Persona("Lucas", "Olivera");
console.log(persona1.obtenerNombreCompleto());
console.log(persona1.nombre);
console.log(persona1.apellido); */


// Operaciones con funciones callback
/* const sumar = (valor1, valor2) => valor1 + valor2;
const restar = (valor1, valor2) => valor1 - valor2;
const multiplicar = (valor1, valor2) => valor1 * valor2;
const dividir = (valor1, valor2) => valor1 / valor2;

// Opción #1
const operacion = (valor1, valor2, fnCallback) => fnCallback(valor1, valor2);

// Opción #2 (Es equivalente)
const operacion2 = (valor1, valor2, fnCallback) => {
    return fnCallback(valor1, valor2);
}

let resultado = operacion2(10, 20, multiplicar);
console.log("Resultado: " + resultado); */


// Promesas (poseen 3 estados)
// Pendiente (estado por defecto)
// Completada (fullfilled)
// Rechazada (rejected)

/* const promesa = () => {
    return new Promise((resolve, rejected) => {
        //console.log("Promesa pendiente");
        //resolve("Promesa cumplida"); // Completando la promesa
        rejected("Promesa rechazada"); // Rechazando la promesa
    })
}

console.log(promesa()); */

const cupon = (codigo) => {
    return new Promise((res, rej) => {
        if (codigo == "CUPON10") {
            res("Cupón válido! Tenes un 10% de descuento!");
        } else {
            rej("Cupón inválido!");
        }
    })
}

console.log(cupon("QWERTY"));
console.log(cupon("CUPON10"));






