import React, { useState } from 'react'
import axios from "axios"
import { IoMdClose } from "react-icons/io";
import { useNavigate } from 'react-router-dom';

const Login = ({setisopen}) => {
  const [email,setemail] = useState("")
  const[password,setpassword] = useState("")
  const[issignup,setissignup] = useState(false)
  const[error,seterror] = useState('')
  const navigate = useNavigate()


  const handleonsubmit = async (e) => {
    e.preventDefault()
    let endpoint = (issignup)? "signup" : "login"
    await axios.post(`http://localhost:3000/${endpoint}`,{email,password})
    .then((res)=>{
      localStorage.setItem("token",res.data.token)
      localStorage.setItem("user",JSON.stringify(res.data.user))
      setisopen(false)
    })
    .catch(data=>seterror(data.response?.data?.error))

    
  }
   
  return (
    <>
    <form onSubmit={handleonsubmit} className='box'>
        <div >
            
            <label className='email'>Email : </label>
            <input placeholder='enter your email id' type='email' className='input1' onChange={(e)=>setemail(e.target.value)}></input>
            <div onClick={setisopen} className='close'><IoMdClose /></div>
        </div>
        <div>
            <label className='pass'>Password : </label>
            <input placeholder='enter the password' type='password' className='input2' onChange={(e)=>setpassword(e.target.value)}></input>
        </div>
        
            <button type="submit" className='login'>{(issignup)?"Signup":"Login"}</button><br></br>
            {(error!='') && <h6 className='error'>{error}</h6>}
            <div className='hello'>
              <p onClick={()=>setissignup(pre=>!pre)} >{ (issignup)?"Already have an account ?":"Create an new account ?" } </p>
              <p onClick={()=>setissignup(pre=>!pre)} className='account'>{ (issignup)?"Login":"Signup" }</p>
              <span style={{color:"red"}}>{error}</span>
              </div>
        
    </form>
    </>
  )
}

export default Login