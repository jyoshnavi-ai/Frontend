import React from 'react'
import { Link } from 'react-router-dom'
import { HelloContext } from './App'
import { useContext } from 'react'

const Navbar = () => {
  const {cart,setCart}=useContext(HelloContext)
  return (
    <>
    <Link to="/">Home</Link>
    <Link to="/product/iphone/15">Products</Link>
    <Link to="/contact">Contact</Link>
    <div>
      <p>cart : {cart.length}</p>
    </div>
    </>
  )
}

export default Navbar