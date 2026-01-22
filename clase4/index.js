// Creamos un Servidor con el módulo nativo http
/* const http = require("http"); // en el package.json, el type debe ser commonjs */ 
/* import http from "http" // en el package.json, el type debe ser module

const port = 8080;

const server = http.createServer((request, response) => {
    //response.end("Hola! Estamos en el Curso de Backend I");
    response.end(`<html>
    <body>
    <p style="color:white; background-color:black; padding:10px; font-weight:bold;">Hola! Estamos en el Curso de Backend I</p>
    </body>
    </html>`);
})

server.listen(port, () => {
    console.log("Servidor activo: " + port);
}) */


// Creamos un Servidor utilizando el módulo express
/* import express from "express"

const app = express();
const port = 8080;

app.get("/", (request, response) => {
    response.send("Hola! Estamos en el Curso de Backend I");
})

app.listen(port, () => {
    console.log("Servidor activo: " + port);
}) */


// Vamos a crear un Servidor con varias rutas
import express from "express"

const app = express();
const port = 8080;

/* const usuario = {id:1, nombre:"Lucas Olivera", email:"lucas.olivera@gmail.com", gamer:true};

app.get("/bienvenida", (request, response) => {
    response.send("<div style='color:white; background-color:blue; padding:10px; font-size:40; font-style:italic; font-weight:bold;'>Hola! Estamos en el Curso de Backend I</div>");
});
app.get("/usuario", (request, response) => {
    response.send(usuario);
}); */

app.use(express.json()); // Agregar esta linea para poder trabajar con JSON

app.listen(port, () => {
    console.log("Servidor activo: " + port);
})

let usuarios = [
    {id:1, nombre:"Lucas Olivera", email:"lucas.olivera@gmail.com", gamer:true, genero:"M"},
    {id:2, nombre:"Agustin Portanier", email:"agus.portanier@gmail.com", gamer:true, genero:"M"},
    {id:3, nombre:"David Sanchez", email:"david.sanchez@gmail.com", gamer:false, genero:"M"},
    {id:4, nombre:"Maria Damiani", email:"maria.damiani@gmail.com", gamer:false, genero:"F"},
    {id:5, nombre:"Valetín Herrera", email:"v.herrera@gmail.com", gamer:true, genero:"M"}
]

/* app.get("/", (req, res) => {
    let filtro;
    const {genero, gamer} = req.query;

    if (genero) {
        filtro = usuarios.filter(item => item.genero == genero);
    } else {
        filtro = usuarios;
    }

    res.send(filtro);
})
app.get("/:id", (req, res) => {
    //const id = req.params.id;
    const {id} = req.params;
    const usuario = usuarios.find(item => item.id == id);
    
    if (!usuario) {
        res.send({error:"No se encontró el Usuario!"});
    }

    res.send(usuario);
}) */

// Vamos armar un CRUD de Usuarios
const obtenerId = () => {
    let max = 0;

    usuarios.forEach(item => {
        if (item.id > max) {
            max = item.id
        }
    })

    return (max + 1);
}

app.get("/usuarios", (req, res) => {
    res.send(usuarios);
})
app.get("/usuarios/:id", (req, res) => {
    const {id} = req.params;
    const usuario = usuarios.find(item => item.id == id);
    
    if (!usuario) {
        res.send({error:"No se encontró el Usuario!"});
    }

    res.send(usuario);
})
app.post("/usuarios", (req, res) => {
    const {nombre, email, gamer, genero} = req.body;
    const id = obtenerId();
    const nuevoUsuario = {id:id, nombre, email, gamer, genero};
    usuarios.push(nuevoUsuario);
    res.send(nuevoUsuario);
})
app.put("/usuarios/:id", (req, res) => {
    const {id} = req.params;    
    const usuario = usuarios.find(item => item.id == id);
    
    if (!usuario) {
        res.send({error:"No se encontró el Usuario!"});
    }   

    const {nombre, email, gamer, genero} = req.body;
    usuario.nombre = nombre;
    usuario.email = email;
    usuario.gamer = gamer;
    usuario.genero = genero;  
    res.send({estado:"ok", mensaje:"El Usuario #" + id + " se actualizó correctamente!"});
})
app.delete("/usuarios/:id", (req, res) => {
    const {id} = req.params;    
    const usuario = usuarios.find(item => item.id == id);
    
    if (!usuario) {
        res.send({error:"No se encontró el Usuario!"});
    }

    const usuariosActualizados = usuarios.filter(item => item.id != id);
    usuarios = usuariosActualizados;
    res.send({estado:"ok", mensaje:"El Usuario #" + id + " se eliminó correctamente!"});
});