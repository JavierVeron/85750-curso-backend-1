const fs = require("fs");

const archivo = "fechaHora.txt";
const fecha = new Date();
const fechaHora = `${fecha.getDate()}-${fecha.getMonth()+1}-${fecha.getFullYear()} ${fecha.getHours()}:${fecha.getMinutes()}:${fecha.getSeconds()}`;

fs.writeFile(archivo, fechaHora, (error, resultado) => {
    if (error) {
        console.log("No se pudo escribir el archivo!");
    } else {
        fs.readFile(archivo, "utf-8", (error, resultado) => {
            if (error) {
                console.log("No se pudo leer el archivo!");
            } else {
                console.log(resultado);
            }
        })
    }
})