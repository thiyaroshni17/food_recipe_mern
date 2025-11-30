import React from 'react'
import {createBrowserRouter,RouterProvider} from "react-router-dom"
import "./App.css"
import Home from './pages/Home'
import MainNavigation from './components/MainNavigation'
import axios from 'axios'
import Sharefood from './pages/sharefood'

const getallrecipes = async() => {
  let allrecipes = [];
  await axios.get("http://localhost:3000/recipe").then(res=>{
    allrecipes=res.data;  
})
   return allrecipes;
}

const router = createBrowserRouter([
  {path:"/",element:<MainNavigation/>,children:[{path:"/",element:<Home/>,loader:getallrecipes}]},
  {path:"/myrecipe",element:<Home/>},
  {path:"/favrecipe",element:<Home/>},
  {path:"/addrecipe",element:<Sharefood/>}
  
])

function App() {
  return (
    <>
    <RouterProvider router={router}></RouterProvider>
    </>
  )
}
export default App