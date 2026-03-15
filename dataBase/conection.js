

const mongoose = require("mongoose");


const conection = async () => {

    try {

        await mongoose.connect("mongodb://localhost:27017/my_users");

        console.log("Conectado correctamente a la base de datos");

    } catch (error) {


        throw new Error("No logro conectar a la base de datos");


    }

}

module.exports = {
    conection
}