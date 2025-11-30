const jwt=require("jsonwebtoken")
require('dotenv').config()

const verifyToken=async(req,res,next)=>{
    const db = process.env.CONNECTION_STRING
    let token = req.headers["authorization"]

    if(token){
        token = token.split(" ")[1]
        jwt.verify(token,db,(err,decoded)=>{
            if(err){
                return res.status(400).json({message:"invalid token"})
            }
            else{
                console.log(decoded)
                req.user=decoded
            }
        })
        next()
    }
    else{
        return res.status(400).json({message:"invalid token"})
    }
}
module.exports = verifyToken