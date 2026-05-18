import React, { useEffect, useState } from "react";
import axios from "axios";
import PatientCard from "./PatientCard";

function App() {
  const [patients, setPatients] = useState([]);

  const [FormData, setFormData] = useState({
    name: "",
    disease: "",
    doctor: "",
    gender: "",
  });

  // Handle Input Change
  function HandleChange(e) {
    setFormData({
      ...FormData,
      [e.target.name]: e.target.value,
    });
  }

  // Get Patients
  async function getPatients() {
    try {
      let res = await axios.get("https://doc-back.onrender.com/patients");

      console.log(res);

      setPatients(res.data);
    } catch (error) {
      console.log(error);
    }
  }

  // Add Patient
  async function addPatient(e) {
    e.preventDefault();

    try {
      const patientData = {
        name: FormData.name,
        disease: FormData.disease,
        doctor: FormData.doctor,
        gender: FormData.gender,
      };

      let res = await axios.post(
        "https://doc-back.onrender.com/patients",
        patientData,
      );

      console.log(res);

      alert("Patient Added Successfully");

      setFormData({
        name: "",
        disease: "",
        doctor: "",
        gender: "",
      });

      getPatients();
    } catch (error) {
      console.log(error);
    }
  }

  // Delete Patient
  async function DeletePatients(id) {
    try {
      const res = await axios.delete(
        `https://doc-back.onrender.com/patients/${id}`,
      );

      console.log(res.data);

      alert("Patient Deleted Successfully");

      getPatients();
    } catch (error) {
      console.log(error);
    }
  }

  // Edit Patient
  async function EditPatients(patient) {
    try {
      const newName = prompt("Enter Name:", patient.name);

      const newDisease = prompt("Enter Disease:", patient.disease);

      const currentDoctor =
        typeof patient.doctor === "string"
          ? patient.doctor
          : typeof patient.doctor?.name === "string"
            ? patient.doctor.name
            : patient.doctor?.name?.name || "";

      const newDoctor = prompt("Enter Doctor:", currentDoctor);

      const newGender = prompt("Enter Gender:", patient.gender);

      if (!newName || !newDisease || !newDoctor || !newGender) return;

      const updateData = {
        name: newName,
        disease: newDisease,
        doctor: newDoctor,
        gender: newGender,
      };

      await axios.put(
        `https://doc-back.onrender.com/patients/${patient.id}`,
        updateData,
      );

      alert("Patient Edited Successfully");

      getPatients();
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getPatients();
  }, []);

  return (
    <>
      <h1>Hospital Management System</h1>

      <form onSubmit={addPatient}>
        <input
          type="text"
          placeholder="Enter patient name"
          name="name"
          value={FormData.name}
          onChange={HandleChange}
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="Enter disease name"
          name="disease"
          value={FormData.disease}
          onChange={HandleChange}
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="Enter doctor name"
          name="doctor"
          value={FormData.doctor}
          onChange={HandleChange}
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="Enter patient gender"
          name="gender"
          value={FormData.gender}
          onChange={HandleChange}
        />

        <br />
        <br />

        <button type="submit">Submit</button>
      </form>

      <hr />

      {patients.length === 0 ? (
        <h2>Patients Data Loading...</h2>
      ) : (
        <>
          <h1>Patients Details</h1>

          <div className="plist">
            {patients.map((v, index) => (
              <div key={index}>
                <PatientCard
                  name={v.name}
                  disease={v.disease}
                  gender={v.gender}
                  doctor={
                    typeof v.doctor === "object"
                      ? typeof v.doctor.name === "object"
                        ? v.doctor.name.name
                        : v.doctor.name
                      : v.doctor
                  }
                />

                <button onClick={() => DeletePatients(v.id)}>
                  Delete Patient
                </button>

                <button onClick={() => EditPatients(v)}>Edit Patient</button>
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
}

export default App;
