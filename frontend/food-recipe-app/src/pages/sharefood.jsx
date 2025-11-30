import React, { useState } from 'react'
import { IoMdClose } from "react-icons/io";
import axios from "axios"
import { useNavigate } from 'react-router-dom'

const Sharefood = () => {
    const [recipedata,setrecipedata] = useState({})
        const navigate = useNavigate()
    const onhandlechange=(e)=>{
        console.log(e.target.files[0])
        let val =(e.target.name==="ingredients")?e.target.value.split(','):(e.target.name==="coverimage")? e.target.files[0]:e.target.value
        setrecipedata(pre=>({...pre,[e.target.name]:val}))
    }
    const onhandlesubmit=async(e)=>{
        e.preventDefault()
         console.log(recipedata)
        await axios.post("http://localhost:3000/recipe/add",recipedata,{
            headers:{
                'Content-Type':'multipart/form-data',
                'authorization' : 'bearer '+localStorage.getItem("token")
            }
        })
        .then(()=>navigate("/"))
    }
  return (
    <div className='recipemodal'>
        <form className='recipeform' onSubmit={onhandlesubmit}>
            <div className='closeshare' onClick={()=>navigate("/")}><IoMdClose /></div>
            <h2 className='topic'>Share your food recipe</h2>

            
                <div className='div1'>
                 <label>Title:</label>
                <textarea type="text" row='1' name="title" onChange={onhandlechange}></textarea >
                </div>
          
                <div className='div2'>
                <label>Ingredients:</label>
                <textarea type="text" row='5' name="ingredients" onChange={onhandlechange}></textarea>
                </div>
           
                <div className='div3'>
                <label>Instruction:</label>
                <textarea row='5' name="instruction" onChange={onhandlechange}></textarea>
                </div>
            
                <div className='div4'>
                <label>Time:</label>
                <input type='time' name="time"onChange={onhandlechange}></input>
                </div>
            
                <div className='div5'>
                <label>Coverimage:</label>
                <input type='file' name="coverimage" onChange={onhandlechange}></input>
                </div>
           
                
            
            <button type='submit' className='sharebtn'>Share food</button>
        </form>
    </div>
  )
}

export default Sharefood
