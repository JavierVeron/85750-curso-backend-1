// Tipos de Consoles
/* console.log("Esto es un mensaje!");
console.info("Mensaje informativo");
console.warn("Mensaje advertencia");
console.error("Mensaje de error");
console.log("123456"); // string
console.log(123456); // number (integer)
console.log(1234.56); // number (float)
console.log(true); // boolean
const producto = {id:1, nombre:"Coca Cola", precio:3500}
console.log(producto); // objeto
console.log(producto.nombre + " $" + producto.precio); // objeto
const nombres = ["Nicolas", "Lautaro", "Ignacio", "Jerlib", "Florencia", "María"]
console.log(nombres); // Array
console.log(nombres[4]); // Array */


// Variables
// Opción #1
/* let nombre; // Declaración de una variable
nombre = "Lucas"; // Asignación de un valor a una variable
// Opción #2
let nombre2 = "Santiago"; // Declaración y asignación a una variable (2 en 1)
nombre2 = "María";
console.log(nombre2); */


// Constantes
/* const nombre3 = "Facundo"; // Se declarar y se inicializan 1 sola vez
//nombre3 = "Florencia";
console.log(nombre3); */


// Creo un objeto
/* const persona = {
    nombre:"Lucas",
    apellido:"Olivera",
    edad:25,
    sexo:"masculino"
}
persona.nombre = "Juan";
console.log(persona); */


// Funciones
// Opción #1 => utilizando la palabra reservada function
/* function saludar(nombre) {
    console.log("Hola, " + nombre + "!!!");
} */
// Opción #2 => función anónima (como buena práctica declarar las nombre de función con "const")
/* const saludar = function(nombre) {
    console.log("Hola, " + nombre + "!!!");
} */
// Opción #3 => función flecha o arrow function (versión más simplificada)
/* const saludar = (nombre) => {
    console.log("Hola, " + nombre + "!!!");
} */

//saludar("Jonathan")

// Opción #4 => declaro y ejecuto una función anónima
/* let nombre = "Maximialiano";
((valor) => {
    console.log("Hola, " + valor + "!!!");
})(nombre); */


// Funciones con Return
/* const saludar = (nombre) => {
    return "Hola, " + nombre + "!!!";
}
const saludar2 = (nombre) => "Hola, " + nombre + " 🤖"; // con paréntesis o sin paréntesis te devuelve el valor (return implícito)
let resultado = saludar("Nacho");
console.log(resultado);
console.log(saludar("Maxi"));
console.log(saludar2("Santiago")); */


// Ejemplo prático #1
/* const nombres1 = [];
const nombres2 = ["Nicolas", "Lautaro", "Ignacio", "Jerlib", "Florencia", "María"];

function mostrarLista(unArray) {
    if (unArray.length == 0) {
        console.log("Lista vacía!");
    } else {
        for (const elemento of unArray) {
            console.log(elemento);            
        }

        console.log("Total: " + unArray.length);
    }
}

mostrarLista(nombres2); */


// Clases
/* class Persona {
    constructor(valor1, valor2) {
        this.nombre = valor1; // Estas son las propiedades (variables)
        this.apellido = valor2;
        this.estadoCivil = "soltero/a"; // valor fijo
    }

    static especie = "humano";

    saludar() { // Estas son los métodos (funciones)
        return "Hola, " + this.nombre + " " + this.apellido + " (" + Persona.especie + ")";
    }

    casar() {
        this.estadoCivil = "casado/a";
    }
}

const persona1 = new Persona("Facundo", "Riccio");
const persona2 = new Persona("Luciana", "Gruszecka", "CABA");
console.log(persona1.nombre);
console.log(persona2.saludar());
persona2.casar();
persona1.nombre = "Santiago";
persona1.apellido = "Perez";
console.log(persona1);
console.log(persona2);
console.log(persona1.saludar()); */


// Ejemplo prático #2
class Contador {
    constructor(nombre) {
        this.responsable = nombre;
        this.cuentaIndividual = 0;
    }

    static cuentaGlobal = 0

    getResponsable() {
        return this.responsable;
    }

    contar() {
        this.cuentaIndividual++;
        Contador.cuentaGlobal++;
    }

    getCuentaIndividual() {
        return this.cuentaIndividual;
    }

    getCuentaGlobal() {
        return Contador.cuentaGlobal;
    }
}

const contador1 = new Contador("Contador #1");
const contador2 = new Contador("Contador #2");
const contador3 = new Contador("Otro Contador");
contador1.contar();
contador1.contar();
contador2.contar();
contador1.contar();
contador1.contar();
contador2.contar();
contador3.contar();
contador3.contar();
console.log(contador1.getResponsable());
console.log("Cuenta Individual: " + contador1.getCuentaIndividual());
console.log("Cuenta Global: " + contador1.getCuentaGlobal());
console.log(contador2.getResponsable());
console.log("Cuenta Individual: " + contador2.getCuentaIndividual());
console.log("Cuenta Global: " + contador2.getCuentaGlobal());
console.log(contador3.getResponsable());
console.log("Cuenta Individual: " + contador3.getCuentaIndividual());
console.log("Cuenta Global: " + contador3.getCuentaGlobal());
