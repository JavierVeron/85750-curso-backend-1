import express from "express"
import handlebars from "express-handlebars"
import __dirname from "./utils.js"
import {Server, Socket} from "socket.io"
import viewsRouter from "./routes/viewsRouter.js"

const app = express()
const port = 8080
const httpServer = app.listen(port, () => {
    console.log("Servidor activo: " + port);
})
const socketServer = new Server(httpServer);

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(__dirname + "/public"));
app.engine("handlebars", handlebars.engine());
app.set("views", __dirname + "/views");
app.set("view engine", "handlebars");
app.get("/", viewsRouter);

// Array de mensajes
const mensajes = [
    /* {socketId:1, mensaje:"hola!"},
    {socketId:2, mensaje:"cómo estas?"},
    {socketId:3, mensaje:"todo bien?"} */
];

const generarId = () => {
    return mensajes.length + 1;
}

socketServer.on("connection", socket => {
    console.log("Nuevo Usuario Conectado!");

    // Capturo un mensaje enviado por el Cliente desde el Servidor en el canal "message"
    socket.on("message", data => {
        console.log(data);
    })

    // Envío un mensaje desde el Servidor por el canal "message" al Cliente
    /* socket.emit("message", "Hola, saludo desde el lado del Servidor!");

    // Enviar para todos, menos para el Cliente actual
    socket.broadcast.emit("messageBroadCast", "Hola para Todos, menos para el Nuevo Usuario! (que no ve este mensaje)");

    // Enviar para todos (todos)
    socketServer.emit("messageTodos", "Hola a Todo el Mundo!"); */

    // Envio los mensajes
    socket.emit("mensajes", mensajes);

    // Recibo los mensajes
    socket.on("mensajes", data => {
        const nuevoMensaje = {socketId:generarId(), mensaje:data};
        mensajes.push(nuevoMensaje);
        socketServer.emit("mensajes", mensajes);
    })
})
