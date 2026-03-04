import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/KycList.css";

function KycList() {
  const [kycs, setKycs] = useState([]);
  const [search,setSearch]=useState("");

  useEffect(() => {
    loadKycs();
  }, []);

  const loadKycs = async () => {
    try {
      const res = await axios.get("http://localhost:8080/kyc");
      setKycs(res.data);
    } catch (error) {
      alert("Cannot load KYC list");
      console.error(error);
    }
  };

   const updateStatus = async (id, status) => {
      try {
        await axios.put(
          `http://localhost:8080/kyc/${id}/status?status=${status}`
        );
        loadKycs();
      } catch (error) {
        alert("Failed to update status");
        console.error(error);
      }
    };

    const deleteKyc=async(id)=>{
     await axios.delete(`http://localhost:8080/kyc/${id}`);
     alert("Deleted successfully");
     loadKycs();
    };

   const filteredKycs = kycs.filter((k) =>
     k.customerName.toLowerCase().includes(search.toLowerCase())
   );


  return (
    <div className="list-container">
      <h3>KYC Records</h3>

      <div className="table-header">
      <input type="text" placeholder="Search by customer name" value={search} className="search-input" onChange={(e)=>setSearch(e.target.value)}/>
      </div>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>PAN</th>
            <th>Aadhaar</th>
            <th>Status</th>
            <th>Update Status</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {filteredKycs.map((k) => (
            <tr key={k.id}>
              <td>{k.customerName}</td>
              <td>{k.pan}</td>
              <td>{k.aadhaar}</td>
              <td>{k.status}</td>
              <td>
                   <select value={k.status} disabled={k.status==="APPROVED"} onChange={(e) => updateStatus(k.id, e.target.value)}>
                        <option value="PENDING">PENDING</option>
                        <option value="APPROVED">APPROVED</option>
                        <option value="REJECTED">REJECTED</option>
                   </select>
              </td>
              <td><button className='delete-btn' onClick={()=>deleteKyc(k.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default KycList;

