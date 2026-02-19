import express from "express"
import mongoose from "mongoose"
import __dirname from "./utils.js"
import userRouter from "./routes/user.router.js"
import studentRouter from "./routes/student.router.js"

const app = express()
const port = 8080
app.listen(port, () => {
    console.log("Servidor activo: " + port);
})

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use("/api/users", userRouter);
app.use("/api/students", studentRouter);

mongoose.connect("mongodb+srv://javierveron:Javier123!@codercluster.d33hyf3.mongodb.net/?appName=CoderCluster");