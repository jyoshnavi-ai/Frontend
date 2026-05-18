import React from 'react'
import useFetch from './useFetch'
function Fashion(){
    const {data}=useFetch('https://fakestoreapi.com/products')
    return(
        <div>
            {
                data.map((v)=>(
                    <div key={v.id}>
                        <h3>{v.title}</h3>
                    </div>
                ))
            }
        </div>
    )
}

export default Fashion