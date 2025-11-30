import React from 'react'
import foodpic from "../assets/food pic.webp"
import Recipeitem from '../components/Recipeitem'
import { useNavigate, useNavigation } from 'react-router-dom'

function Home() {
  const navigate = useNavigate()
    
    
  return (
    <>
    <div className='box1'>
    <div className='left'>
        <h1>Food Recipe Blog</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus quos cupiditate nihil in fugiat illo ea consequuntur ab non a, recusandae, aliquid eveniet? Maxime, dicta voluptates consequatur sapiente magni voluptate.</p>
        <button onClick={()=>navigate("/addrecipe")}>Share your food</button>
    </div>
    <div className='right'>
        <img src={foodpic} width="350px" height="300px"></img>
    </div>
    </div>
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="#00cba9" fillOpacity="1" d="M0,32L48,80C96,128,192,224,288,229.3C384,235,480,149,576,128C672,107,768,149,864,160C960,171,1056,149,1152,160C1248,171,1344,213,1392,234.7L1440,256L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path></svg>
    <div>
      <Recipeitem/>
    </div>
    </>
  )
}

export default Home