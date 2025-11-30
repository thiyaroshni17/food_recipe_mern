const mongoose = require("mongoose");

const recipe = new mongoose.Schema({
    title:{
        type : String,
        required: true,
        trim : true,
        max :[30,"title should not exceed more than 30 characters"]
    },
    ingredients:{
        type:Array,
        required: true,
        trim : true,
        min:[20,"atleast 20 characters is required"]
    },
    instruction:{
        type: String,
        trim:true
    },
    time:{
        type: String,
        trim: true
    },
    coverimage:{
        type: String
    },
    postedAt:{
        type: Date,
        default: Date.now
    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
},{timestamps:true});

module.exports = mongoose.model("userschema",recipe)