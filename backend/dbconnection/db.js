const mongoose = require("mongoose");
require('dotenv').config()


const connection = async()=>{
    try{
        await mongoose.connect(process.env.CONNECTION_STRING);
        console.log("mongodb is connected successfully")
    }
    catch(e){
        console.log("mongodb connection is failed",e)
    }
}
module.exports = connection