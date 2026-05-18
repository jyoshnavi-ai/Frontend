import React,{useContext} from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { HelloContext } from './App'

const Navbar = () => {
     const {cart,setCart}=useContext(HelloContext)
     const user=JSON.parse(localStorage.getItem('customer'))
     const navigate=useNavigate()
     function handleLogout(){
        localStorage.removeItem('customer')
        navigate('/login')
     }
    return (
        <>
           <div id="navbar">
             <Link to="/" id="one">Home</Link>
            <Link to="/products" id="one">Products</Link>
            <Link to="/contact" id="one">Contact</Link>
            <Link id="one"><h1>{cart.length}</h1></Link>
            <Link id="one" to="/fashion">Fashion</Link>
            {
                !user?
                (<Link to="/Login" id="one">Login</Link>)
                :
                (<button onClick={handleLogout}>Logout</button>)
            }
           </div>
        </>
    )
}

export default Navbar