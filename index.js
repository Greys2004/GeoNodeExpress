const express = require("express");
const routerApi = require("./routes/rutas");

// se crea la aplicacion 
const app = express();
const port = 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("API tienda - funcionando");
});

// se conectan al router general
// es coimo decir "rutas.js, toma mi servidor y agrégale rutas"
routerApi(app);

app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});