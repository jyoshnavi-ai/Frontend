import React, { createContext, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Home'
import Products from './Products'
import Contact from './Contact'
import Navbar from './Navbar'
import ProtectedRoute from './ProtectedRoute'
import Login from './Login'
export const HelloContext = createContext()
import Fashion from './Fashion'

const App = () => {
  const[cart,setCart]=useState([])
  return (
    <>
      <HelloContext.Provider value={{cart,setCart}}>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={
              <ProtectedRoute>
                <Products />
              </ProtectedRoute>
            } />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login/>}/>
          </Routes>
        </BrowserRouter>
      </HelloContext.Provider>
    </>
  )
}

export default App