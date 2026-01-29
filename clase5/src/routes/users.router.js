import { Router } from "express";

const usersRouter = Router();
const users = [
    {id:1, nombre:"Lucas Olivera", email:"lucaso@gmail.com"},
    {id:2, nombre:"Maria Damiani", email:"mariad@gmail.com"}
];

usersRouter.get("/", (req, res) => {    
    res.send(users);
})

usersRouter.get("/:id", (req, res) => {
    const {id} = req.params;
    const user = users.find(item => item.id == id);

    if (user) {
        res.send(user);
    } else {
        res.status(400).send({status:"error", message:"No se encontró el Usuario!"})
    }
})

usersRouter.post("/", (req, res) => {
    const {nombre, email} = req.body;
    const nuevoUsuario = {id:(users.length+1), nombre:nombre, email:email}
    users.push(nuevoUsuario);
    res.send({status:"ok", message:"Se agregó el nuevo Usuario!", data:nuevoUsuario});
})

export default usersRouter