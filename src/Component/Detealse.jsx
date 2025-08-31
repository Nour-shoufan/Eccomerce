import React from 'react'
// import { useSelector } from 'react-redux'
 import { useSelector, useDispatch } from 'react-redux';
// import { addToCart } from '../redux/Slice'; // عدل المسار حسب مشروعك
import { Button, Container, Row, Col, Card } from 'react-bootstrap';
export const Detealse = () => {


  const SelectProdect= useSelector((state)=> state.rootReducer.detaiels[0]);
  


    

    if (!SelectProdect) {
    return <p>Loading product details...</p>;
  }



  return (
    <Container className="my-5">
      <Row className="justify-content-center">
        <Col md={6}>
          <Card className="shadow-sm">
            <Card.Img
              variant="top"
              src={SelectProdect.image}
              alt={SelectProdect.title}
              style={{ height: '300px', objectFit: 'contain', padding: '20px' }}
            />
            <Card.Body>
              <Card.Title>{SelectProdect.title}</Card.Title>
              <Card.Text>
                <strong>Price:</strong> ${SelectProdect.price}
              </Card.Text>
              <Card.Text>{SelectProdect.description}</Card.Text>
              <Button variant="primary" >
                Add to Cart
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}
