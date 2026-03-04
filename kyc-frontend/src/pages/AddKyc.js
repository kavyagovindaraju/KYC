import React, { useState } from "react";
import axios from "axios";
import "../styles/KycForm.css";

function AddKyc() {
  const [kyc, setKyc] = useState({
    customerName: "",
    pan: "",
    aadhaar: "",
    status: "PENDING",
  });

  const handleChange = (e) => {
    setKyc({ ...kyc, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8080/kyc", kyc);
      alert("KYC Added Successfully");

      setKyc({
        customerName: "",
        pan: "",
        aadhaar: "",
        status: "PENDING",
      });
    } catch (error) {
      alert("Error adding KYC");
      console.error(error);
    }
  };

  return (
    <div className="form-container">
      <h3>Add KYC</h3>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Customer Name</label>
          <input type="text" name="customerName" value={kyc.customerName} onChange={handleChange} required/>
        </div>

        <div className="form-group">
          <label>PAN</label>
          <input type="text" name="pan" value={kyc.pan} onChange={handleChange} required/>
        </div>

        <div className="form-group">
          <label>Aadhaar</label>
          <input type="text" name="aadhaar" value={kyc.aadhaar} onChange={handleChange} required/>
        </div>

        <div className="form-group">
          <label>Status</label>
          <select name="status" value={kyc.status} onChange={handleChange}>
            <option>PENDING</option>
            <option>APPROVED</option>
            <option>REJECTED</option>
          </select>
        </div>

        <button type="submit" className="submit-btn">
          Add KYC
        </button>
      </form>
    </div>
  );
}

export default AddKyc;
