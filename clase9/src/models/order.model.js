import mongoose from "mongoose"

const orderSchema = new mongoose.Schema({
    nombre:String,
    precio:Number,
    tamano:{
        type:String,
        enum:["chica", "mediana", "grande"],
        default:"mediana"
    },
    cantidad:Number
})

export const orderModel = mongoose.model("orders", orderSchema)