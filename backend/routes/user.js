const express = require("express")
const routes = express.Router()
const {signup,login,userinfo} = require("../controller/user")

routes.post("/signup",signup)
routes.post("/login",login)
routes.get("/user/:id",userinfo)

module.exports=routes