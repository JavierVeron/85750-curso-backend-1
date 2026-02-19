import { Router } from "express"
import { studentModel } from "../models/student.model.js";

const studentRouter = Router();

studentRouter.get("/upload", async (req, res) => {
    try {
        const students = [
            {nombre:"Lucas", apellido:"Olivera", edad:25, dni:11222333, curso:"Backend I", nota:10},
            {nombre:"Federico", apellido:"Bustos", edad:26, dni:11222334, curso:"Backend II", nota:9},
            {nombre:"Maria", apellido:"Damiani", edad:27, dni:11222335, curso:"Backend III", nota:8},
            {nombre:"Julian", apellido:"Muriel", edad:22, dni:11222336, curso:"Backend I", nota:6},
            {nombre:"Santiago", apellido:"Perez", edad:23, dni:11222337, curso:"Backend II", nota:5},
            {nombre:"David", apellido:"SanchezPerez", edad:24, dni:11222338, curso:"Backend III", nota:4}
        ]
        const resultado = await studentModel.create(students);
        res.send({status:"ok", message:"Los Estudiantes se cargaron correctamente!"}); 
    } catch (error) {
        console.log(error);
    }
})

studentRouter.get("/", async (req, res) => {
    try {
        const resultado = await studentModel.find();
        
        if (resultado.length > 0) {
            res.send(resultado);
        } else {
            res.send({status:"ok", message:"No se encontraron Estudiantes!"});
        }
    } catch (error) {
        console.log(error);
    }
})

studentRouter.get("/:id", async (req, res) => {
    try {
        const {id} = req.params;
        const resultado = await studentModel.find({_id:id});

        if (resultado.length > 0) {
            res.send(resultado);
        } else {
            res.send({status:"error", message:"No se encontró al Estudiante!"});
        }
    } catch (error) {
        console.log(error);
        res.send({status:"error", message:"No se encontró al Estudiante!"});
    }
})

studentRouter.post("/", async (req, res) => {
    try {
        const {nombre, apellido, edad, dni, curso, nota} = req.body;

        if (!nombre || nombre == "") {
            res.status(400).send({status:"error", message:"Falta completar el Campo Nombre!"});
        }

        if (!apellido || apellido == "") {
            res.status(400).send({status:"error", message:"Falta completar el Campo Apellido!"});
        }

        if (!edad || edad == "") {
            res.status(400).send({status:"error", message:"Falta completar el Campo Edad!"});
        }

        if (!dni || dni == "") {
            res.status(400).send({status:"error", message:"Falta completar el Campo DNI!"});
        }

        if (!curso || curso == "") {
            res.status(400).send({status:"error", message:"Falta completar el Campo Curso!"});
        }

        if (!nota || nota == "") {
            res.status(400).send({status:"error", message:"Falta completar el Campo Nota!"});
        }

        const estudiante = {nombre, apellido, edad, dni, curso, nota};
        const resultado = await studentModel.create(estudiante);
        res.send({status:"ok", data:resultado});
    } catch (error) {
        console.log(error);
        res.status(400).send({status:"error", message:"Ya existe un Estudiante con el DNI ingresado!"});
    }
})

studentRouter.put("/:id", async (req, res) => {
    try {
        const {id} = req.params;
        const {nombre, apellido, edad, dni, curso, nota} = req.body;

        if (nombre == "") {
            res.status(400).send({status:"error", message:"Falta completar el Campo Nombre!"});
        }

        if (apellido == "") {
            res.status(400).send({status:"error", message:"Falta completar el Campo Apellido!"});
        }

        if (edad == "") {
            res.status(400).send({status:"error", message:"Falta completar el Campo Edad!"});
        }

        if (dni == "") {
            res.status(400).send({status:"error", message:"Falta completar el Campo DNI!"});
        }

        if (curso == "") {
            res.status(400).send({status:"error", message:"Falta completar el Campo Curso!"});
        }

        if (nota == "") {
            res.status(400).send({status:"error", message:"Falta completar el Campo Nota!"});
        }

        const estudiante = req.body;
        const resultado = await studentModel.updateOne({_id:id}, estudiante);      
        
        if (resultado.modifiedCount > 0) {
            res.send({status:"ok", message:"El Estudiante se ha actualizado correctamente!"});   
        } else {
            res.send({status:"error", message:"No se pudo actualizar el Estudiante!"});
        }
    } catch (error) {
        console.log(error);
        res.send({status:"error", message:"No se pudo actualizar el Estudiante!"});
    }
})

studentRouter.delete("/:id", async (req, res) => {
    try {
        const {id} = req.params;
        const resultado = await studentModel.deleteOne({_id:id});

        if (resultado.deletedCount > 0) {
            res.send({status:"ok", message:"El Estudiante se ha eliminado correctamente!"});   
        } else {
            res.send({status:"error", message:"No se pudo eliminar el Estudiante!"});
        }
    } catch (error) {
        console.log(error);
        res.send({status:"error", message:"No se pudo eliminar el Estudiante!"});
    }
})

export default studentRouter