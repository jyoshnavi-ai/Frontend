import React,{useContext,useMemo,useState} from 'react'
import { useNavigate,useParams } from 'react-router-dom'
import { HelloContext } from './App'
import axios from 'axios'

const Products = () => {
  const {cart,setCart}=useContext(HelloContext)
  const[products,setProducts]=useState([
    {id:1,productname:"Microwaves",price:"500000",pimg:"https://images-eu.ssl-images-amazon.com/images/G/31/IMG15/Irfan/GATEWAY/MSO/B07G5J5FYP._SY232_CB667322346_.jpg"},
    {id:2,productname:"washing machine",price:"600000",pimg:"https://images-eu.ssl-images-amazon.com/images/G/31/IMG15/Irfan/GATEWAY/MSO/Appliances-QC-PC-186x116--B08CPQVLZT._SY232_CB667322346_.jpg"},
    {id:3,productname:"Refrigerator",price:"700000",pimg:"https://images-eu.ssl-images-amazon.com/images/G/31/IMG15/Irfan/GATEWAY/MSO/B08345R1ZW---372x232._SY232_CB667322346_.jpg"},
    {id:4,productname:"Laptop",price:"400000",pimg:"https://images-eu.ssl-images-amazon.com/images/G/31/AmazonBusiness/img25/nov/bau/ain/gw1/Laptops_372_232._SY232_CB777666522_.jpg"},
  ])
  function addToCart(produce){
   setCart(previous=>[...previous,produce])
  }
  const[search,setSearch]=useState('')
  const filteredProducts=useMemo(()=>{
    console.log('only during search, products update the function rendered')
    return products.filter((item)=>item.productname.toLowerCase().includes(search.toLowerCase()))
  })
  return (
    <div>
      <h1>Products</h1>
    <div id="searchbar">
        <input
      type="text"
      placeholder='Enter Products to search'
      value={search}
      onChange={(e)=>setSearch(e.target.value)}/>
    </div>
  {
    filteredProducts.length===0?
    (<h1>searched Product is Unavailable</h1>):(<p>Branded Items</p>)
  }


      {products.length===0?(<h1>Products Not Available</h1>):(
        <>
        <h1>Products Available</h1>
       <div id="products">
         {
          filteredProducts.map((v)=>(
               <div key={v.id}>
                <li>{v.productname}</li>
                <li>{v.price}₹</li>
                <img src={v.pimg} width="80%"/>
                <button onClick={()=>{addToCart(v)}}>Add To Cart</button>
               </div>
          ))
        }
       </div>
        {
          cart.length===0?(<p>Empty Cart</p>):(
          <>
            {
          cart.map((v)=>(
               <div key={v.id}>
                <li>{v.productname}</li>
               </div>
          ))
        }
          </>)
        }
        </>
      )}
    </div>
  )
}

export default Products