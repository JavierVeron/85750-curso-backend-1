import { Router } from "express";
import { uploader } from "../utils.js";

const petsRouter = Router();
const pets = [
    {id:1, nombre:"Amy"},
    {id:2, nombre:"Benita"},
    {id:3, nombre:"Mora"}
];

petsRouter.get("/", (req, res) => {
    res.send(pets);
})

petsRouter.get("/:id", (req, res) => {
    const {id} = req.params;
    const user = pets.find(item => item.id == id);

    if (user) {
        res.send(user);
    } else {
        res.status(400).send({status:"error", message:"No se encontró la Mascota!"})
    }
})

petsRouter.post("/", uploader.single("file"), (req, res) => {
    const archivo = req.file ? req.file.originalname : "sin-imagen.jpg";
    /* if (!req.file) {
        res.status(400).send({status:"error", message:"No se encontró una imagen!"});
    } */

    const {nombre} = req.body;
    const nuevaMascota = {id:(pets.length+1), nombre:nombre, archivo:archivo}
    pets.push(nuevaMascota);
    res.send({status:"ok", message:"Se agregó la nueva Mascota!", data:nuevaMascota});
})

export default petsRouter