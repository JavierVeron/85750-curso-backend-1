import mongoose from "mongoose"

const courseSchema = new mongoose.Schema({
    titulo:String,
    descripcion:String,
    dificultad:String,
    profesor:String,
    estudiantes:{
        type:Array,
        default:[]
    }
})

export const courseModel = mongoose.model("courses", courseSchema)