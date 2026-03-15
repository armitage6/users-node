const { Schema, model } = require("mongoose");


const UserSchema = Schema({

    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Email inválido"]
    },
    age: {
        type: Number,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    img: {
        type: String,
        default: "default.png"
    }


})


module.exports = model("User", UserSchema, "users");