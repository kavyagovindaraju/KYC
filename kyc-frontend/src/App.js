import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AddKyc from "./pages/AddKyc";
import KycList from "./pages/KycList";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add-kyc" element={<AddKyc />} />
        <Route path="/kyc-list" element={<KycList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;


{/*import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [kycList, setKycList] = useState([]);
  const [form, setForm] = useState({
    customerName: "",
    pan: "",
    aadhaar: "",
    status: "PENDING"
  });

  const backendUrl = "http://localhost:8080/kyc";

  // PAN: 5 letters + 4 digits + 1 letter
  const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
  const aadhaarRegex = /^[0-9]{12}$/;

  useEffect(() => {
    fetchKyc();
  }, []);

  const fetchKyc = async () => {
    const res = await fetch(backendUrl);
    const data = await res.json();
    setKycList(data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!panRegex.test(form.pan)) {
      alert("Invalid PAN format");
      return;
    }

    if (!aadhaarRegex.test(form.aadhaar)) {
      alert("Invalid Aadhaar number");
      return;
    }

    await fetch(backendUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    setForm({
      customerName: "",
      pan: "",
      aadhaar: "",
      status: ""
    });

    fetchKyc();
  };

  const deleteKyc = async (id) => {
    await fetch(`${backendUrl}/${id}`, { method: "DELETE" });
    fetchKyc();
  };

  return (
    <div className="container">
      <h1>KYC Management System</h1>

      <form className="kyc-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="customerName"
          placeholder="Customer Name"
          value={form.customerName}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="pan"
          placeholder="PAN (ABCDE1234F)"
          value={form.pan}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="aadhaar"
          placeholder="Aadhaar (12 digits)"
          value={form.aadhaar}
          onChange={handleChange}
          required
        />

        <select name="status" value={form.status} onChange={handleChange} required>
        <option value="PENDING">PENDING</option>
        <option value="APPROVED">APPROVED</option>
        <option value="REJECTED">REJECTED</option>
        </select>

        <button type="submit">Add KYC</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>PAN</th>
            <th>Aadhaar</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {kycList.map((k) => (
            <tr key={k.id}>
              <td>{k.customerName}</td>
              <td>{k.pan}</td>
              <td>{k.aadhaar}</td>
              <td>{k.status}</td>
              <td>
                <button className="delete-btn" onClick={() => deleteKyc(k.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;*/}
