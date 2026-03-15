const fs = require("fs");
const path = require("path")
const UserSchem = require("../models/userModel")


const test = (req, res) => {

    return res.status(200).json({
        message: "Test desde Contrallers",
    });

}

const createUser = async (req, res) => {

    const parameters = req.body;
    try {

        if (!parameters.name || parameters.name.trim() === '' || !parameters.email || parameters.email.trim() === '' || !parameters.age || isNaN(parameters.age) || parameters.age <= 0) {

            return res.status(400).json({
                message: "Datos ingresados no validos",
            });

        }

        const user = new UserSchem(parameters)
        const userSave = await user.save();

        return res.status(201).json({

            status: 'succes',
            userSave,
            parameters,
            message: "usuarios guardado con exito"
        })

    } catch (error) {

        return res.status(500).json({
            status: "error",
            message: 'Error al guardar usuario',
        })

    }

}

const listArticles = async (req, res) => {

    try {
        let query = UserSchem.find({}).sort({ date: -1 });

        if (req.params.last) {
            query = query.limit(parseInt(req.params.last));
        }

        const users = await query;


        return res.status(200).json({
            status: "succes",
            users,
            message: 'Usuarios obtenidos correctamente',
        })

    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: 'Error al obtener usuarios',
            error: error.message
        })
    }


}

const user = async (req, res) => {

    try {

        const id = req.params.id

        const user = await UserSchem.findById(id);

        if (!user) {
            return res.status(400).json({
                status: "error",
                message: "El usuario es undefined",
            })
        }



        return res.status(201).json({
            status: "success",
            message: "El usuario fue encontrado con exito",
            user,
        })

    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Error al obtener el usuario",
            error: error.message,
        })
    }

}

const updateUser = async (req, res) => {

    try {

        const id = req.params.id;
        let parameters = req.body;



        if (!parameters.name || parameters.name.trim() === '' || !parameters.email || parameters.email.trim() === '' || !parameters.age || isNaN(parameters.age) || parameters.age <= 0) {

            return res.status(400).json({
                message: "Datos ingresados no validos",
            });

        }

        const user = await UserSchem.findOneAndUpdate({ _id: id }, parameters, { new: true });

        if (!user) {
            return res.status(400).json({
                status: "error",
                message: "El usuario es undefined",
            })
        }

        return res.status(201).json({
            status: "success",
            message: "El usuario fue encontrado con exito",
            user,
        })


    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Error al actualizar usuario",
            error: error.message,
        })
    }

}


const loadImg = async (req, res) => {



    try {

        if (!req.file && !req.files) {
            return res.status(400).json({
                status: "error",
                message: "peticion invalida",
            })
        }

        let nameFile = req.file.originalname;
        const file_split = nameFile.split("\.");
        const file_extension = file_split[1];

        if (!["png", "jpg", "jpeg", "gif"].includes(file_extension)) {


            fs.unlink(req.file.path, (error) => {
                return res.status(400).json({
                    status: "error",
                    message: "extension invalida",
                })
            })

        }

        const id = req.params.id;



        const user = await UserSchem.findOneAndUpdate({ _id: id }, { img: req.file.filename }, { new: true });

        if (!user) {
            return res.status(400).json({
                status: "error",
                message: "El usuario es undefined",
            })
        }

        return res.status(201).json({
            status: "success",
            message: "El usuario fue encontrado con exito",
            user,
            file: req.file,
        })



    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Error al subir img",
            error: error.message,
        })
    }

}

const img = (req, res) => {
    const file = req.params.fileImg;
    const path_fisica = "./img/users/" + file;

    fs.stat(path_fisica, (error, exists) => {

        if (exists) {
            return res.sendFile(path.resolve(path_fisica));
        } else {
            return res.status(404).json({
                status: "error",
                message: 'img no existe',
                exists,
                file,
                rute,
            });
        }

    })

}

const searcher = async (req, res) => {

    try {

        const search = req.params.term;

        const users = await UserSchem.find({
            "$or": [
                { "name": { "$regex": search, "$options": "i" } },

            ]
        }).sort({ date: -1 })

        if (!users || users.length === 0) {
            return res.status(404).json({
                status: 'error',
                message: "user no encontrado",
            });
        }

        return res.status(200).json({
            status: 'success',
            message: "users Encontrados",
            users
        });

    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Error al buscar un usuario",
            error: error.message,
        })
    }



}


module.exports = {
    test,
    createUser,
    listArticles,
    user,
    updateUser,
    loadImg,
    img,
    searcher
}