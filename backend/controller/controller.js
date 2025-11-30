const multer  = require('multer')
const express = require("express");
const userschema = require("../models/models")

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './public/images')
  },
  filename: function (req, file, cb) {
    const filename = Date.now() + '-' + file.fieldname
    cb(null, filename)
  }
})

const upload = multer({ storage: storage })

const getallrecipes = async(req,res)=>{
    try{
         const allrecipes =  await userschema.find(req.body);
         if(allrecipes){
            return res.status(201).json({
                success:true,
                message:"all recipes is fetched successfully",
                data:allrecipes
            })
         }else{
            return res.json({
                success:false,
                message:"error in fetching all recipes"
            })
         }
    }
    catch(e){
        console.log("error in fetching allrecipes",e)
    }
}
const getsinglerecipe = async(req,res)=>{
    try{
        const singlerecipe = await userschema.findById(req.params.id);
          if(singlerecipe){
            return res.status(201).json({
                success:true,
                message:"requested recipe is fetched successfully",
                data:singlerecipe
            })
         }else{
            return res.status(404).json({
                success:false,
                message:"error in fetching requested recipe"
            })
         }
        
    }
    catch(e){
        console.log("error in fetching singlerecipe",e)

    }

}
const updaterecipe = async(req,res)=>{
    try{
         const updaterecipe = await userschema.findByIdAndUpdate(req.params.id,req.body,{
            new:true
        })
          if(updaterecipe){
            return res.status(201).json({
                success:true,
                message:"recipe updated successfully",
                data:updaterecipe
            })
         }else{
            return res.status(404).json({
                success:false,
                message:"error in updating the recipe "
            })
         }
    }
    catch(e){
        console.log("error in updating recipe",e)

    }

}
const deleterecipe = async(req,res)=>{
    try{
        const Deleterecipe = await userschema.findByIdAndDelete(req.params.id);
          if(Deleterecipe){
            return res.status(201).json({
                success:true,
                message:"deleted successfully",
                data:Deleterecipe
            })
         }else{
            return res.status(404).json({
                success:false,
                message:"error in deleting recipes"
            })
         }
    }
    catch(e){
        console.log("erro in deleting a recipe",e)

    }

}
const addrecipe = async(req,res)=>{
    try{
        const {title,ingredients,instruction,time} = req.body
        if(!title || !ingredients){
            return res.json({
                success:true,
                message:"new recipe is added successfully"
            })
        }else{
            return res.status(404).json({
                success:false,
                message:"error in adding a newrecipe"
            })
        }
    }
    catch(e){
        console.log("erro in adding a recipe",e)

    }

}

module.exports={getallrecipes,getsinglerecipe,addrecipe,updaterecipe,deleterecipe,upload}
