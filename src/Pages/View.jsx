import React, { useEffect, useState } from 'react'
import { Button } from 'react-bootstrap'
import Header from '../Components/Header'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToWishlist, removeFromWishlist } from '../Redux/Slice/wishlistSlice'
import { addToCart } from '../Redux/Slice/cartSlice'

function View() {

  const{wishlist}=useSelector(state=>state.wishlistReducer)
  const dispatch=useDispatch()
  const {id}=useParams()
  const[product,setProduct]=useState({})
  const cart= useSelector(state=>state.cartReducer)

  useEffect(()=>{
    const allProducts=JSON.parse(localStorage.getItem("allProducts"))
    setProduct(allProducts?.find(item=>item?.id==id))
  },[])

  const handleAddtoWishlist=(product)=>{
    const existingProduct=wishlist.find(item=>item.id==product.id)
    if(existingProduct){
      alert("product already exists")
    }
    else{
      dispatch(addToWishlist(product))
      alert("Item added to wishlist")
    }
  }
  
  const handleAddtoCart=(product)=>{
    dispatch(addToCart(product))
    dispatch(removeFromWishlist(product.id))
    alert("Item added to cart")
  }

  return (
    <div>
      <Header/>
      <div style={{marginTop:"200px"}}>
        <div className="row w-100 container">
          <div className="col-lg-4 mt-5">
            <img src={product?.thumbnail} alt="" />
          </div>
          <div className="col-lg-2"></div>
          <div className="col-lg-6 mt-5">
            <p>pid:{product?.id}</p>
            <h1>{product?.title}</h1>
            <p>{product?.description}</p>
            <h3>Price: <span className='text-danger'>{product.price}</span></h3>
            <div className="d-flex justify-content-between">
              <Button className='btn btn-info rounded' onClick={()=>{handleAddtoWishlist(product)}}>Wishlist<i className="fa-solid fa-heart text-danger"></i></Button>
              <Button className='btn btn-info rounded' onClick={()=>handleAddtoCart(product)}>Cart<i className="fa-solid fa-cart-shopping text-warning"></i></Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default View
