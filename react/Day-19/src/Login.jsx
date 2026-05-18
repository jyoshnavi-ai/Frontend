import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
function Login(){
    const[user,setUser]=useState('')
    const navigate=useNavigate()
    function handleLogin(){
        const userdata={
            username:user
        }
        localStorage.setItem('customer',JSON.stringify(userdata))
        navigate("/products")
    }
    return(
        <>
        <input type="text" placeholder='Enter Username' value={user} onChange={(e)=>setUser(e.target.value)}/>
        <button onClick={handleLogin}>Login</button>
        </>
    )
}

export default Login