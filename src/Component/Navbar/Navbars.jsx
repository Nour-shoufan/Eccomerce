import React from "react";
import { Link } from "react-router-dom";
//  import { ShoppingCart } from 'lucide-react';
// import { FaShoppingCart } from 'react-icons/fa';
import { useSelector } from "react-redux";

export const Navbars = () => {
  const Cart= useSelector((state)=>state.rootReducer);
  return (
    <nav className="navbar navbar-expand-lg bg-body-white shadow-sm">
      <div className="container-fluid">
        <a className="navbar-brand fw-bold" >
          Shope
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item " >
              <Link to='/' className="nav-link active " >
              Home
              </Link>
            </li>
            <li>
              <Link to='/cart' className="nav-link active" >
              Cart
              </Link>
            
            </li>
          
          </ul>
          {/* <ShoppingCart className="w-6 h-6 text-gray-700" /> */}

     <div style={{ position: "relative", display: "inline-block", fontSize: "25px", marginRight:'20px' }}>
      🛒
    
        <span
          style={{
            position: "absolute",
            top: "-8px",
            right: "-8px",
            background: "red",
            color: "white",
            fontSize: "9px",
            padding: "2px 6px",
            borderRadius: "50%",
          }}
        >
          {Cart.Products.length}
        </span>
      
    </div>
   

          <form className="d-flex" role="search">
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search"
              aria-label="Search"
            />
            <button className="btn btn-outline-success" type="submit">
              Search
            </button>
          </form>
        </div>
      </div>
    </nav>
  );
};
