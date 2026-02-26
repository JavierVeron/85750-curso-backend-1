import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
    nombre:String,
    apellido:String,
    email:{
        type:String,
        index:true
    },
    genero:String
})

export const userModel = mongoose.model("users", userSchema)