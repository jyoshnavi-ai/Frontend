import React from 'react'

function PatientCard(props) {
  return (
    <>PatientCard
    <h1>Patient Name:{props.name}</h1>
    <h2>Disease:{props.disease}</h2>
    <h3>Gender:{props.gender}</h3>
    <h4>Doctor:{props.doctor}</h4>
    </>
  )
}

export default PatientCard