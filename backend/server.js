const express = require("express");
require("dotenv").config();
const connection = require("./dbconnection/db")
const routes = require("./routes/routes")
const user = require("./routes/user")
const app = express();
const cors = require("cors");

app.use(express.json());
connection();
app.use(cors());
app.use(express.static('public'))
app.use("/",user);
app.use("/recipe",routes);

const PORT =  process.env.PORT || 4000;
app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);
})




