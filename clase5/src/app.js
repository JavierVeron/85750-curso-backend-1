import express from "express"
import handlebars from "express-handlebars"
import usersRouter from "./routes/users.router.js";
import petsRouter from "./routes/pets.router.js";
import usuariosRouter from "./routes/usuarios.router.js";
import __dirname from "./utils.js"

const app = express();
const port = 8080;
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(__dirname + "/public"));
app.engine("handlebars", handlebars.engine());
app.set("views", __dirname + "/views");
app.set("view engine", "handlebars");

app.listen(port, () => {
    console.log("Servidor activo: " + port);
})

app.get("/", (req, res) => {
    res.render("index", {title:"Gonzalez, Jerlib", nombre:"Jerlib", apellido:"Gonzalez"})
})

app.use("/api/users", usersRouter);
app.use("/api/pets", petsRouter);
app.use("/usuarios", usuariosRouter);