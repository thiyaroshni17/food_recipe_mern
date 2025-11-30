const express = require("express");
const routes = express.Router();
const {getallrecipes,getsinglerecipe,addrecipe,updaterecipe,deleterecipe,upload} = require("../controller/controller");
const verifyToken = require("../middlewae/auth");

routes.get("/",getallrecipes);
routes.get("/:id",getsinglerecipe);
routes.post("/add",upload.single('coverimage'),verifyToken, addrecipe);
routes.put("/update/:id",updaterecipe);
routes.delete("/delete/:id",deleterecipe);

module.exports = routes