import React, { useEffect, useState } from 'react'
import axios from 'axios'

function useFetch(url){
    const[data,setData]=useState([])
    async function getInfo(){
        try{
            const res=await axios.get(url)
            setData(res.data)
            console.log(res.data)
        }
        catch(error){
            console.log("Failed to fetch")
        }
        finally{
            console.log("Data Loading")
        }
    }
    useEffect(()=>{
        getInfo(url)
    },[])
    return {data}
}

export default useFetch