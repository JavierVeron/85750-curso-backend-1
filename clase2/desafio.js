class TicketManager {
    #precioBaseGanancia = 50000;
    constructor() {
        this.eventos = [];
    }

    getEventos() {
        return this.eventos;
    }

    generarId() {
        return this.eventos.length + 1;
    }

    agregarEventos(nombre, lugar, precio, capacidad=50, fecha) {
        if (!fecha) {
            const fechaActual = new Date();
            fecha = `${fechaActual.getDate()}-${fechaActual.getMonth() + 1}-${fechaActual.getFullYear()}`
        }

        const evento = {id:this.generarId(), nombre, lugar, precio:((precio*1.15) + this.#precioBaseGanancia), capacidad, fecha, participantes:[]};
        this.eventos.push(evento);
        console.log("El evento se ha agregado correctamente!");
    }

    agregarUsuario(idEvento, idUsuario) { //1, 2
        const evento = this.eventos.find(item => item.id == idEvento);

        if (evento) {
            if (evento.participantes.length < evento.capacidad) {
                evento.participantes.push(idUsuario);
                console.log("Se ha agregado el Usuario al Evento!");
            } else {
                console.log("Error, no hay más lugar para Participantes!");
            }
        } else {
            console.log("Error, no existe el Evento ingresado!");
        }
    }

    ponerEventoEnGira(idEvento, nuevaLocalidad, nuevaFecha) {
        const evento = this.eventos.find(item => item.id == idEvento);

        if (evento) {
            const nuevoEvento = {...evento, lugar:nuevaLocalidad, fecha:nuevaFecha, participantes:[]};
            console.log("El Evento se puso en Gira!");
            this.agregarEventos(nuevoEvento.nombre, nuevoEvento.lugar, nuevoEvento.precio, nuevoEvento.capacidad, nuevoEvento.fecha);
        } else {
            console.log("Error, no existe el Evento ingresado!");
        }
    }
}

const CM = new TicketManager();
CM.agregarEventos("Chayanne", "Movistar Arena", 89000, 2, "24-02-2026");
CM.agregarEventos("Chayanne", "Movistar Arena", 89000, 2, "25-02-2026");
console.log(CM.getEventos());
CM.agregarUsuario(1, 1);
CM.agregarUsuario(3, 1); // Fallar por Evento
CM.agregarUsuario(1, 2);
CM.agregarUsuario(1, 3); // Fallar por participantes
CM.agregarUsuario(2, 3);
CM.ponerEventoEnGira(1, "City Center Rosario", "01-03-2026");
console.log(CM.getEventos());