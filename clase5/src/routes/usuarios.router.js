import { Router } from "express";

const usuariosRouter = Router();
const users = [
    {id:1, nombre:"Lucas", apellido:"Olivera", edad:25, email:"lucaso@gmail.com"},
    {id:2, nombre:"Maria", apellido:"Damiani", edad:23, email:"mariad@gmail.com"},
    {id:3, nombre:"Cristian", apellido:"Lucena", edad:25, email:"cristianl@gmail.com"},
    {id:4, nombre:"Federico", apellido:"Bustos", edad:26, email:"fedeb@gmail.com"},
    {id:5, nombre:"Santiago", apellido:"Perez", edad:27, email:"santipo@gmail.com"}
];

const food = [
    {id:1, nombre:"Milanesas con Puré"},
    {id:2, nombre:"Hamburguesas con Papa Fritas"},
    {id:3, nombre:"Fideos a la Bolognesa"},
    {id:4, nombre:"Asado con Fritas"},
    {id:5, nombre:"Pizza con Jamón y Morrón"}
]

usuariosRouter.get("/", (req, res) => {
    const numeroRandom = Math.ceil(Math.random() * (users.length-1));
    const user = users[numeroRandom];

    res.render("usuarios", {title:"Usuarios", user:user, food:food, isAdmin:true});
})

usuariosRouter.get("/register", (req, res) => {
    res.render("register", {title:"Agregar nuevo Usuario"});
})

usuariosRouter.post("/", (req, res) => {
    const {nombre, correo, contrasena} = req.body;
    const nuevoUsuario = {id:(users.length+1), nombre:nombre, correo:correo, contrasena:contrasena};
    console.log(nuevoUsuario);
    
    users.push(nuevoUsuario);
    res.send({status:"ok", message:"Se agregó el nuevo Usuario!", data:nuevoUsuario});
})

export default usuariosRouter