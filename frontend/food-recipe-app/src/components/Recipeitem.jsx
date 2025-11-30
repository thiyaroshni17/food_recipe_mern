import React from 'react'
import { useLoaderData } from 'react-router-dom'
import foodpic from '../assets/food pic.webp'
import { MdAccessTime } from "react-icons/md";
import { FaHeart } from "react-icons/fa";

const Recipeitem = () => {
    const allrecipes = useLoaderData().data;
    console.log(allrecipes)
  return (
    <>
    <div className='card-container'>
            {
            allrecipes?.map((item,index)=>{
               return (
                <div key={index} className='card'>
                  <div className='img'>
                        <img src={foodpic} width="150px" height="100px"></img> 
                        </div> 
                    <div className='card-body'> 
                         <div className='title'>{item.title}</div>
                         <div className='card-body2'>
                        <p>{item.time} <MdAccessTime /></p>
                        <p><FaHeart /></p>
                        </div>
                    </div>
                </div>

               )
            })
        }
            

        </div>
    </>
  )
  
}


export default Recipeitem