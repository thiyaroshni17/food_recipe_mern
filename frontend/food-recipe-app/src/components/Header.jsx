import React, { useEffect } from 'react'
import { useState } from 'react'
import Modal from './modal'
import Login from './login'
import { NavLink } from 'react-router-dom'

const Header = () => {
  const [isopen,setisopen] = useState(false)
  let token = localStorage.getItem("token")
  const[islogin,setislogin] = useState(token ? false : true)
  useEffect(()=>{
    setislogin(token?false : true)
  })
  const login = ()=>{
    if(token){
      localStorage.removeItem("token")
      localStorage.removeItem("user")
      setislogin(true)
    }
    else{
    setisopen(true)
    }
  }
  return (
    <>
    
       <header>
        <div>
            <h3>Food Blog</h3>
        </div>
        <div className='ul'>
            <ul>
                <li><NavLink to='/'>Home</NavLink></li>
                <li onClick={()=>islogin && setisopen(true)}><NavLink to={(!islogin) ? '/myrecipe' : "/" }>MyRecipe</NavLink></li>
                <li  onClick={()=>islogin && setisopen(true)}><NavLink to={(!islogin) ? '/favrecipe' : "/"}>Favourites</NavLink></li>
                <li onClick={login}>{(islogin)? "Login" : "Logout"}</li>
                
            </ul>
        </div>
        
       </header>
       {(isopen) && <Modal onclose={()=>setisopen(false)}><Login setisopen={()=>setisopen(false)}/></Modal>}

    </>
  )
}

export default Header