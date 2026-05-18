import React, { useContext, useState } from 'react'
import { HelloContext } from './App'

const Products = () => {

  const { cart, setCart } = useContext(HelloContext)

  const [products, setProducts] = useState([
    { id: 1, productname: "Mobile", price: "50000" },
    { id: 2, productname: "Laptop", price: "60000" },
    { id: 3, productname: "Refrigerator", price: "70000" },
    { id: 4, productname: "AC", price: "40000" },
  ])

  function addToCart(product) {
    setCart(previous => [...previous, product])
  }

  return (
    <div>

      <h1>Products {cart.length}</h1>

      {
        products.length === 0 ? (
          <h1>Products not available</h1>
        ) : (
          <>
            <h1>Products Available</h1>

            {
              products.map((v) => (
                <div key={v.id}>
                  <li>{v.productname}</li>
                  <li>{v.price}</li>

                  <button onClick={() => addToCart(v)}>
                    Add To Cart
                  </button>
                </div>
              ))
            }

            {
              cart.length === 0 ? (
                <p>Empty Cart</p>
              ) : (
                <>
                  <h2>Cart Items</h2>

                  {
                    cart.map((v, index) => (
                      <div key={index}>
                        <li>{v.productname}</li>
                      </div>
                    ))
                  }
                </>
              )
            }
          </>
        )
      }

    </div>
  )
}

export default Products