import React from 'react'
import { Button, Card, Col, Row } from 'react-bootstrap'
import Header from '../Components/Header'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromWishlist } from '../Redux/Slice/wishlistSlice'
import { addToCart } from '../Redux/Slice/cartSlice'
function Wishlist() {

  const{wishlist}=useSelector(state=>state.wishlistReducer)
  const dispatch=useDispatch()
  const cart=useSelector(state=>state.cartReducer)
  const handleAddtoCart=(product)=>{
    dispatch(addToCart(product))
    dispatch(removeFromWishlist(product.id))
    alert("Item added to cart")
  }

  return (
    <div>
      <Header/>
      <div style={{marginTop:"100px"}} className="container-fluid">
        <Row>
          {
            wishlist.length>0?wishlist.map((product,index)=>(
              <Col className='m-3' key={index}>
            <Card style={{ width: '18rem' }}>
          <Card.Img variant="top" src={product?.thumbnail} />
              <Card.Body>
                <Card.Title className='text-warning'>{product?.Title}</Card.Title>
                <Card.Text>
                  {product?.description.slice(0,50)}. . .
                </Card.Text>
                <div className="d-flex justify-content-between">
                  <Button className='btn btn-light' onClick={()=>dispatch(removeFromWishlist(product?.id))}><i className="fa-solid fa-trash text-danger"></i></Button>
                  <Button className='btn btn-light' onClick={()=>handleAddtoCart(product)}><i className="fa-solid fa-cart-shopping text-warning"></i></Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
            )):<div className='text-center' style={{marginTop:"100px"}}>
              <img src="https://krosfitsports.com/public/empty-cart.gif" alt="" />
              <h1 className='text-danger mt-5'>Your Wishlist Is Empty ....</h1>
            </div>
            }
        </Row>
      </div>
    </div>
  )
}

export default Wishlist
