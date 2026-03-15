const { conection } = require('./dataBase/conection');
const express = require("express");
const cors = require("cors");
const rutesUser = require("./route/userRoute")



const startServer = async () => {

    try {
        await conection();
        const app = express();
        const port = 8080;

        app.use(cors());
        app.use(express.json());
        app.use(express.urlencoded({ extended: true }))


        app.use("/api", rutesUser);

        app.listen(port, () => {
            console.log("Servidor Corriendo en el puerto 8080");
        })

    } catch (error) {
        console.log("No logro iniciar servidor", error.message);

    }
}

startServer();