import React, { useEffect } from "react";
import { useLoaderData } from "react-router-dom";
import { Row, Col } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { addToCart, showDetails } from "../../Slice";
import { Hero } from "../Hero/Hero";
import { useState } from "react";
import { Filter } from "../Filttring/Filter";
import { Link } from "react-router-dom"; 
import axios from "axios";
export const Prodect = () => {
  // const Products = useLoaderData();
  const [products, setProducts] = useState([]);

   
  useEffect(()=>{
       const Products= axios.get("https://fakestoreapi.com/products")
        .then(res=>{
              setProducts(res.data)
        })
        .catch(err=>{
          console.error(err);
        })
  },[])

  // useEffect(()=>{
  //    if(Products){
  //     setProducts(P);
  // // console.log(Products.data);

  //    }
  // },[Products])

  const dispatch= useDispatch();
  return (
    <>
    <div className="hero" >
      {/* <Filter/>
    <Hero /> */}
<Row 
  className="justify-content-center g-3" 
  style={{ margin: '10px auto', maxWidth: '1200px' }}
>
  {products.map((item) => (
    <Col 
      key={item.id} 
      lg={4} md={4} sm={6} xs={12} 
      className="d-flex justify-content-center"
    >
      <div className="card h-100 d-flex flex-column" style={{ width: '90%' }}>
        <Link to={`prodect/${item.id}`} onClick={()=> dispatch(showDetails(item))}>
          <img 
          src={item.image} 
          className="card-img-top" 
          alt={item.title} 
          style={{ height: '200px', objectFit: 'contain', marginTop: '10px' }} 
        />
        </Link>
      
        <div className="card-body d-flex flex-column">
          <h6 className="card-title">{item.title}</h6>
          <p style={{ fontSize: '20px' }} className="card-text">{item.price} $</p>
          <div className="mt-auto">
            <button  
              onClick={() => {
                dispatch(addToCart({
                  id: item.id,
                  image: item.image,
                  title: item.title,
                  price: item.price,
                  quantity: 1,
                }));
                console.log(`تمت إضافة ${item.title} إلى السلة`);
              }}
              className="btn btn-primary w-100"
            >
              Add To Cart
            </button>
          </div>
        </div>
      </div>
    </Col>
  ))}
</Row>

    </div>
  
    </>
  );
};
