import mongoose from "mongoose"

const studentSchema = new mongoose.Schema({
    nombre:String,
    apellido:String,
    email:String,
    genero:String,
    courses:{
        type:[
            {
                course:{
                    type:mongoose.Schema.Types.ObjectId,
                    ref:"courses"
                }
            }
        ], 
        default:[]
    }
})

export const studentModel = mongoose.model("students", studentSchema)