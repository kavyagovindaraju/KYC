import React from "react";
import "../styles/Home.css";

function Home() {
  return (
    <div className="page">
      <h2>Welcome to KYC Management System</h2>
      <p>
        This system helps banks manage customer KYC details such as PAN,
        Aadhaar, and verification status.
      </p>
    </div>
  );
}

export default Home;
