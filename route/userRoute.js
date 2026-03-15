const express = require("express");
const router = express.Router();
const multer = require("multer");
const userControllers = require("../controllers/userControllers");

const storageImg = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "./img/users")
    },


    filename: (req, file, cb) => {

        cb(null, "users" + Date.now() + file.originalname);

    }

})

const load = multer({ storage: storageImg });


router.get("/rute-test", userControllers.test);
router.post("/create", userControllers.createUser);
router.get("/list-users", userControllers.listArticles);
router.get("/list-users/:last", userControllers.listArticles);
router.get("/list-user/:id", userControllers.user);
router.put("/list-user/:id", userControllers.updateUser);
router.post("/load-img/:id", [load.single("file0")], userControllers.loadImg);
router.get("/img/:fileImg", userControllers.img);
router.get("/searcher/:term", userControllers.searcher);







module.exports = router;
