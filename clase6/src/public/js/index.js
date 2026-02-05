const socket = io();

// Emito un mensaje desde el Cliente
/* socket.emit("message", "Hola, saludo desde el lado del Cliente!");

// Recibo un mensaje desde el Servidor
socket.on("message", data => {
    document.getElementById("mensaje").innerHTML = data;
    console.log(data);
})

socket.on("messageBroadCast", data => {
    document.getElementById("mensajeBroadCast").innerHTML = data;
    console.warn(data);
})

socket.on("messageTodos", data => {
    document.getElementById("mensajeTodos").innerHTML = data;
    console.info(data);
}) */

// Recibo los Mensajes del Servidor
socket.on("mensajes", data => {
    let contenidoHTML = `<ul class="list-group">`;

    data.forEach(item => {
        contenidoHTML += `<li class="list-group-item">${item.mensaje}</li>`;
    });

    contenidoHTML += `</ul>`;
    document.getElementById("mensajes").innerHTML = contenidoHTML;
})

// Envio un Mensaje al Servidor
const enviarMensaje = () => {
    const mensaje = document.getElementById("mensaje");
    socket.emit("mensajes", mensaje.value);
    mensaje.value = "";
}