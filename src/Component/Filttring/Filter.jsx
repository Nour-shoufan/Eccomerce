import React, { useEffect, useState } from 'react'
import { Link, useLoaderData } from 'react-router-dom'
import '../../App.css'
export const Filter = () => {
   const Categories= useLoaderData();
   
   
  // const categorie= Categories.data.map((item)=>(item.category));
  // const uniqueCategories= [...new Set(categorie)];
  const[categories, setCategories]= useState([]);
  useEffect(()=>{
     if(Categories&& Categories.data){
        const categorie= Categories.data.map((item)=>(item.category));
        const uniqCat= [...new Set(categorie)];
        setCategories(uniqCat);
     }
  },[Categories])

  return (
  <>
  
  
    <div style={{ backgroundColor:'white',padding:'15px',marginTop:'10px' }}>
      {/* <Link to={``}/>  */}
      {categories.map((item, index)=>(
         <Link  className="link"  key={index} to={`/products/${item}`} >
           {item}
          </Link>
        
      ))}
    </div>
  
  </>
  
  )
}
