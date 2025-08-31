import React from 'react'
import { Prodect } from '../Home/Prodect'
// import { Outlet } from 'react-router-dom'

export const Hero = () => {
  return (
    <div>
       <img style={{ margin:"10px",width:'100%'}}  src={require("../../assest/an_online_shopping_image_ (1).jfif")}/>

       
       <Prodect/>
    </div>
  )
}
