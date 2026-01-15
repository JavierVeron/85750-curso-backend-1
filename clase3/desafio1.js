// Generar la función de números aleatorios (1 al 20)
// Generar 10.000 números aleatorios (guardarmos en un array)
// Contar la cantidad de veces que salió dicho número

const generarNumeroAleatorio = () => {
    return new Promise((res) => {
        res(Math.floor(Math.random() * 19) + 1);
    });
}

const generarNumerosAleatorios = async () => {
    const tope = 10000;
    const numerosAleatorios = [];
    const cantidadNumerosAleatorios = [];

    for (let i=0; i<tope; i++) {
        const numero = await generarNumeroAleatorio();
        numerosAleatorios.push(numero);
    }

    for (let i=0; i<numerosAleatorios.length; i++) {
        const numeroEncontrado = numerosAleatorios[i];  //3
        const cantidadNumerosEncontrados = numerosAleatorios.filter(item => item == numeroEncontrado).length;

        if (!cantidadNumerosAleatorios.find(item => item.numero == numeroEncontrado)) {
            cantidadNumerosAleatorios.push({numero:numeroEncontrado, cantidad:cantidadNumerosEncontrados});
        }
    }

    console.log(numerosAleatorios);
    console.log(cantidadNumerosAleatorios);
}

generarNumerosAleatorios();