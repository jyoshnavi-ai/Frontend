import React, {useEffect, useState} from 'react'
import axios from 'axios'
import PatientCard from './PatientCard'
function App() {
 const[patients,setPatients]=useState([])
  //async, await
  async function getPatients(){
  try{
    let res = await axios.get('https://doc-back.onrender.com/patients')
    console.log(res);

    setPatients(res.data) 
  }
  catch(error){
    console.log(error);
  }
}
  useEffect(()=>{
    getPatients()
  },[])
  return (
    <>
    
    <h1>Hospital Managment System</h1>
    {
      patients.length === 0 ?
      (<h2>Patients Data Loading...</h2>):
      (<>
      <h1>Patients Details</h1>
      <div className = 'plist'>
        {
          patients.map((v,index)=>(
  <div key={index}>
    <PatientCard
      name={v.name}
      disease={v.disease}
      gender={v.gender}
      doctor={v.doctor?.name?.name||"No Doctor"}
    />
  </div>
))
        }
      </div>
      </>)
    }
    </>
  )
}

export default App