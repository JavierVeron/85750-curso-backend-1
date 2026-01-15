const fs = require("fs");

// Sincronimo y Asincronismo
// Sincrónico
/* console.log("Inicio de Programa");
console.log("Mitad de Programa");
console.log("Fin de Programa"); */

// Asíncronismo (setTimeout)
/* console.log("Inicio de Programa");

setTimeout(() => {
    console.log("Mitad de Programa #1");
}, 3000)

setTimeout(() => {
    console.log("Mitad de Programa #2");
}, 1000)

console.log("Fin de Programa"); */

// setInterval
/* const contador = () => {
    console.log("Inicio de Programa");
    let counter = 0;

    let timer = setInterval(() => {
        console.log("Contador: " + counter);
        
        if (counter == 3) {
            console.log("Cortando el setInterval");
            clearInterval(timer);
        }
        
        counter++;
    }, 2000)

    console.log("Fin de Programa");
}

contador(); */


// Filesystem en Node
const nombreArchivo = "archivo.txt";

// FS síncrono
/* fs.writeFileSync(nombreArchivo, "Curso de Backend I\n");

if (fs.existsSync(nombreArchivo)) {
    let contenido = fs.readFileSync(nombreArchivo, "utf-8");
    console.log(contenido);
    fs.appendFileSync(nombreArchivo, "Curso de Backend II\n");
    contenido = fs.readFileSync(nombreArchivo, "utf-8");
    console.log(contenido);
    //fs.unlinkSync(nombreArchivo);
} else {
    console.log("No existe el archivo!");
} */

// FS con callbacks
/* fs.writeFile(nombreArchivo, "Curso Backend I\n", (error) => {
    fs.readFile(nombreArchivo, "utf-8", (error, resultado) => { 
        if (error) {
            console.log("Error no se pudo leer el archivo!");
        } else {
            fs.appendFile(nombreArchivo, "Curso de Backend II\n", (error, resultado) => {
                if (error) {
                    console.log("Error no se pudo actualizar el archivo!");
                } else {
                    fs.readFile(nombreArchivo, "utf-8", (error, resultado) => { 
                        if (error) {
                            console.log("Error no se pudo leer el archivo!");
                        } else {
                            console.log(resultado);
                            fs.unlink(nombreArchivo, (error) => {
                                if (error) {
                                    console.log("Error no se pudo eliminar el archivo!");
                                }
                            });
                        }
                    });
                }
            });
        }
    });
    

    if (error) {
        console.log("Error no se pudo crear el archivo!");
    }
}) */

// FS asíncrono
const operacionesAsincronas = async () => {
    await fs.promises.writeFile(nombreArchivo, "Curso de Backend I\n");

    let contenido = await fs.promises.readFile(nombreArchivo, "utf-8");
    console.log(contenido);

    await fs.promises.appendFile(nombreArchivo, "Curso de Backend II\n");

    contenido = await fs.promises.readFile(nombreArchivo, "utf-8");
    console.log(contenido);

    await fs.promises.unlink(nombreArchivo);
}

operacionesAsincronas();