import express from "express"

const app = express();
const port = 8080;
app.use(express.json());
app.listen(port, () => {
    console.log("Servidor activo: " + port);
})

const frase = {frase:"Frase inicial"};

app.get("/api/frase", (req, res) => {
    res.send(frase);
})
app.get("/api/palabras/:pos", (req, res) => {
    const {pos} = req.params;
    const palabras = frase.frase.split(" ");
    const palabraBuscada = palabras[pos-1];

    if (!palabraBuscada) {
        res.status(400).send({error:"No se encontró la palabra buscada!"});
    }

    res.send({buscada:palabraBuscada, pos:pos});
})
app.post("/api/palabras", (req, res) => {
    const {palabra} = req.body;
    const palabras = frase.frase.split(" ");
    palabras.push(palabra);
    frase.frase = palabras.join(" ");
    
    res.send({palabraAgregada:palabra, pos:palabras.length});
})
app.put("/api/palabras/:pos", (req, res) => {
    const {pos} = req.params;
    const {palabra} = req.body;
    const palabras = frase.frase.split(" ");
    const palabraAnterior = palabras[pos-1];
    palabras[pos-1] = palabra;
    frase.frase = palabras.join(" ");
    
    res.send({actualizada:palabra, anterior:palabraAnterior});
})
app.delete("/api/palabras/:pos", (req, res) => {
    const {pos} = req.params;
    const palabras = frase.frase.split(" ");
    const palabra = palabras[pos-1];
    palabras.splice((pos-1), 1);    
    frase.frase = palabras.join(" ");
    
    res.send({eliminada:palabra});
})