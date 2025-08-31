import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Row } from 'react-bootstrap';
import {Col} from 'react-bootstrap';
import { increment } from '../../Slice';
import { decrement } from '../../Slice';
import { removeItem } from '../../Slice';
import { clear } from '../../Slice';

export const Cart = () => {
  const ProductSelect= useSelector((state)=>state.rootReducer);
  console.log(ProductSelect);
  const dispatch= useDispatch();
  return (
    <div>
      <button className="btn btn-primary w-10"
       onClick={()=>{dispatch(clear())}}
       
      >Clear</button>
      <p>{ProductSelect.Products.totalPrice}</p>
         <Row className="Row" style={{display:'flex', justifyContent: 'center', margin:'30px', }}>
      {ProductSelect.Products.map((item) => (
    <Col  lg={3} md={4} sm={6} xs={12} key={item.id} className="mb-3">
  <div className="card h-100 d-flex flex-column">
    <img src={item.image} className="card-img-top" alt={item.title} style={{ height: '200px', objectFit: 'contain', marginTop:'10px' }} />
    <div className="card-body d-flex flex-column">
      <h5 className="card-title">{item.title}</h5>
      <p className="card-text">{item.totalPrice} $</p>
      <div className="mt-auto">
      <button className="btn btn-primary w-10"
      onClick={()=>{dispatch(decrement(item.id))} }
      
      >-</button>

      
      <span> {item.quantity}</span>
          <button className="btn btn-primary w-10"
      onClick={()=>{dispatch(increment(item.id))} }
      
      >+</button>
      <br/>
      <button className="btn btn-primary w-10"
       onClick={()=>{dispatch(removeItem(item.id))}}
      >حذف</button>

      </div>
    </div>
      </div>
</Col>
      ))}
    </Row>
    </div>
  )
}
