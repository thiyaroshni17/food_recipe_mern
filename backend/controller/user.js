const express = require("express")
const mongoose = require("mongoose")
const userSchema = require("../models/user")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const signup =async(req,res)=>{
      try{
          const {email,password} = req.body
          if(!email || !password){
              res.status(404).json({
                  success:false,
                  error:"email and password is required"
              })
          }
           const signup =  await userSchema.findOne(req.body);
           if(signup){
              res.status(404).json({
                  success:false,
                  error:"email is already existed"
              })
           }else{
            const hashpwd = await bcrypt.hash(password,10)
            const newuser = await userSchema.create({
              email,password:hashpwd
            })
            let token = jwt.sign({email,id:newuser._id},JWT_PASS)
             return res.status(200).json({
                 token,newuser
              })
           }
      }
      catch(e){
          console.log("error in signing up",e)
      }
  
}
const login = async(req,res)=>{
       try{
            const {email,password}=req.body
            if(!email || !password){
                  res.status(404).json({
                  success:false,
                  error:"email and password is required"
              })
            }
            let User = await userSchema.findOne({email})
            if(User && await bcrypt.compare(password,User.password)){
                let token = jwt.sign({email,id:User._id},"rose1717")
                return res.status(200).json({token,user:User})
            }
            else{
                return res.status(400).json({error:"invalid credentials"})
            }
        }
       
       catch(e){
           console.log("error in fetching allrecipes",e)
       }
   
}
const userinfo = async(req,res)=>{
      try{
           const info = await userSchema.findById(req.params.id);
                  if(info){
                    res.status(201).json({
                        success:true,
                        message:"user info fetched successfully",
                        data:info
                    })
                 }else{
                    res.status(404).json({
                        success:false,
                        message:"error in fetching requested info"
                    })
                 }
                
      }
      catch(e){
          console.log("error in fetching allrecipes",e)
      }
  

}

module.exports={signup,login,userinfo}


