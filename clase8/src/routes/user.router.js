import { Router } from "express"
import { userModel } from "../models/user.model.js";

const userRouter = Router();

userRouter.get("/", async (req, res) => {
    try {
        const usuarios = await userModel.find();
        res.send(usuarios);
    } catch (error) {
        console.log(error);
    }
})

userRouter.get("/:id", async (req, res) => {
    try {
        const {id} = req.params;
        const usuario = await userModel.find({_id:id});

        if (usuario.length > 0) {
            res.send(usuario);
        } else {
            res.send({status:"error", message:"No se encontró al Usuario!"});
        }
    } catch (error) {
        console.log(error);
    }
})

userRouter.post("/", async (req, res) => {
    try {
        const {nombre, apellido, email} = req.body;
        const usuario = {nombre, apellido, email};
        const resultado = await userModel.create(usuario);
        res.send({status:"ok", data:resultado});
    } catch (error) {
        console.log(error);
    }
})

userRouter.put("/:id", async (req, res) => {
    try {
        const {id} = req.params;
        /* const {nombre, apellido, email} = req.body;
        const usuario = {nombre, apellido, email}; */
        const usuario = req.body;      
        const resultado = await userModel.updateOne({_id:id}, usuario);        
        
        if (resultado.modifiedCount > 0) {
            res.send({status:"ok", message:"El Usuario se ha actualizado correctamente!"});   
        } else {
            res.send({status:"error", message:"No se pudo actualizar el Usuario!"});
        }
    } catch (error) {
        console.log(error);
    }
})

userRouter.delete("/:id", async (req, res) => {
    try {
        const {id} = req.params;
        const resultado = await userModel.deleteOne({_id:id});

        if (resultado.deletedCount > 0) {
            res.send({status:"ok", message:"El Usuario se ha eliminado correctamente!"});   
        } else {
            res.send({status:"error", message:"No se pudo eliminar el Usuario!"});
        }
    } catch (error) {
        console.log(error);
    }
})

export default userRouter