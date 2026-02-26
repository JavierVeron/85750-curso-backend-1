import express from "express"
import mongoose from "mongoose"
import __dirname from "./utils.js"
import { userModel } from "./models/user.model.js"
import { courseModel } from "./models/course.model.js"
import { studentModel } from "./models/student.model.js"
import { orderModel } from "./models/order.model.js"

const app = express()
const port = 8080
app.listen(port, () => {
    console.log("Servidor activo: " + port);
})

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use("/api/users", userModel);

const enviroment = async () => {
    mongoose.connect("mongodb+srv://javierveron:Javier123!@codercluster.d33hyf3.mongodb.net/?appName=CoderCluster");

    // Insert para 5000 usuarios
    /* let usuarios = 5000;

    for(let i=1; i<=usuarios; i++) {
        await userModel.insertOne({nombre:"Nombre #"+i, apellido:"Apellido #"+i, email:"usuario"+i+"@gmail.com", genero:(Math.round(Math.random()*1) == 1 ? "M":"F")})
    }

    console.log("Usuarios Agregados!"); */

    // Observar estadísticas (con índices)
    /* let resultado = await userModel.find({email:"usuario4979@gmail.com"}).explain('executionStats');
    console.log(resultado); */

    // Vamos a agregar algunos Cursos
    /* await courseModel.insertOne({curso:"Backend I", descripcion:"Curso de Backend I", dificultad:"Intermedio", profesor:"Lucas Olivera"});
    await courseModel.insertOne({curso:"Backend II", descripcion:"Curso de Backend II", dificultad:"Intermedio", profesor:"Santiago Perez"});
    await courseModel.insertOne({curso:"Backend III", descripcion:"Curso de Backend III", dificultad:"Avanzado", profesor:"Maria Damiani"});
    console.log("Cursos agregados!"); */

    // Vamos a agregar algunos Estudiantes
    /* await studentModel.insertOne({nombre:"Lucas", apellido:"Olivera", email:"lucas@gmail.com", genero:"M"});
    await studentModel.insertOne({nombre:"Santiago", apellido:"Perez", email:"santi@gmail.com", genero:"M"});
    await studentModel.insertOne({nombre:"Maria", apellido:"Damiani", email:"maria@gmail.com", genero:"F"});
    await studentModel.insertOne({nombre:"Federico", apellido:"Bustos", email:"fede@gmail.com", genero:"M"});
    await studentModel.insertOne({nombre:"Jonathan", apellido:"Aguirre", email:"jonanthan@gmail.com", genero:"M"});
    console.log("Estudiantes agregados!"); */

    // Vamos a buscar los Id de Curso y Estudiante
    /* const curso1 = await courseModel.find({_id:"69a053c2ed86613d3e3e15f8"});
    const curso2 = await courseModel.find({_id:"69a053c3ed86613d3e3e15fc"});
    const curso3 = await courseModel.find({_id:"69a053c3ed86613d3e3e15fe"});
    console.log(curso1, curso2, curso3); */

    /* const estudiante1 = await studentModel.findOne({_id:"69a054c02240b46645499af8"});
    const estudiante2 = await studentModel.findOne({_id:"69a054c12240b46645499afe"});
    const estudiante3 = await studentModel.findOne({_id:"69a054c12240b46645499b02"});
    //console.log(estudiante1, estudiante2, estudiante3); */

    // Agregar el Id del Curso en el array Cursos del Estudiante    
    /* estudiante1.courses.push({course:"69a053c2ed86613d3e3e15f8"});
    estudiante2.courses.push({course:"69a053c3ed86613d3e3e15fc"}, {course:"69a053c3ed86613d3e3e15fe"});
    estudiante3.courses.push({course:"69a053c3ed86613d3e3e15fe"});
    console.log(estudiante1, estudiante2, estudiante3); */
    
    // Actualizar los datos de los Estudiantes
    /* await studentModel.updateOne({_id:"69a054c02240b46645499af8"}, estudiante1);
    await studentModel.updateOne({_id:"69a054c12240b46645499afe"}, estudiante2);
    await studentModel.updateOne({_id:"69a054c12240b46645499b02"}, estudiante3);
    console.log("Estudiantes actualizados!"); */

    // Vamos a buscar un estudiante
    /* const estudiante = await studentModel.findOne({_id:"69a054c12240b46645499afe"}).populate("courses.course");
    console.log(JSON.stringify(estudiante, null, "\t")); */

    // Vamos a agregar unas Ordenes
    /* await orderModel.insertMany([
        {nombre:"Muzzarella", precio:40000, tamano:"mediana", cantidad:2},
        {nombre:"Muzzarella con jamón", precio:60000, tamano:"grande", cantidad:3},
        {nombre:"Napolitana", precio:50000, tamano:"mediana", cantidad:4},
        {nombre:"Muzzarella", precio:80000, tamano:"grande", cantidad:2},
        {nombre:"Muzzarella con jamón", precio:50000, tamano:"mediana", cantidad:3},
        {nombre:"Muzzarella", precio:30000, tamano:"chica", cantidad:4},
        {nombre:"Napolitana", precio:30000, tamano:"chica", cantidad:2},
        {nombre:"Muzzarella", precio:30000, tamano:"chica", cantidad:3}
    ])
    console.log("Se agregaron las Ordenes!"); */

    // Vamos a consultar las Ordenes
    /* const orders = await orderModel.find({tamano:"mediana"});
    console.log(orders); */

    // Utilizando aggregate
    const orders = await orderModel.aggregate([
        /* {
            $match:{tamano:"mediana"}
        }, */
        {
            $group:{_id:"$nombre", total:{$sum:"$cantidad"}}
        },
        {
            $sort:{_id:1}
        },
        {
            $group:{_id:1, orders:{$push:"$$ROOT"}}
        },
        {
            $project:{
                "_id":0,
                orders:"$orders"
            }
        },
        {
            $merge:{
                into:"reports"
            }
        }
    ]);
    console.log(orders);
}

enviroment();
