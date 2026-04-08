// import Navbar from "../components/Navbar";

// export default function About() {
//   return (
//     <>
//       <Navbar />

//       <div className="container text-center mt-5">
//         <div className="glass-card">
//           <h3 className="text-success">About AgriVision</h3>
//           <p>
//             AgriVision uses AI to detect crop diseases and provide smart
//             agricultural recommendations to farmers.
//           </p>
//         </div>
//       </div>
//     </>
//   );
// }

import React from "react";
import Navbar from "../components/Navbar";

function About() {
  return (
    <div
      style={{
        background: "linear-gradient(to right, #66c380, #429458)",
        minHeight: "100vh",
        fontFamily: "Segoe UI, sans-serif",
      }}
    >
      <Navbar />
      {/* Navbar / Hero */}
      {/* <div
        style={{
          background: "#2e7d32",
          color: "white",
          padding: "15px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <h1 style={{ fontSize: "22px", margin: 0 }}>🌱 KrishiCare</h1>
          <p style={{ fontSize: "12px", margin: 0 }}>
            Helping Farmers with Smart Crop Disease Detection
          </p>
        </div>

        <a
          href="/"
          style={{
            color: "white",
            textDecoration: "none",
            fontSize: "14px",
            fontWeight: "500",
          }}
        >
          Home
        </a>
      </div>

      <div className="container" style={{ marginTop: "30px" }}> */}

        {/* ABOUT */}
        <div style={{ marginTop: "40px" }}>
          <h2 style={{ color: "#2e7d32", fontWeight: "bold" }}>
            About the Application
          </h2>
          <p>
            AgroBytes is a web-based application designed to assist farmers in
            identifying crop diseases quickly and accurately. By simply uploading
            an image of a plant leaf, the system analyzes it using artificial
            intelligence and provides detailed information about the disease,
            along with treatment suggestions and preventive measures.
          </p>

          <p>
            This platform helps farmers take timely action and reduces dependency
            on manual inspection, improving crop quality and productivity.
          </p>
        </div>

        {/* MISSION */}
        <div style={{ marginTop: "40px" }}>
          <h2 style={{ color: "#2e7d32", fontWeight: "bold" }}>
            🎯 Our Mission
          </h2>
          <p>
            Our mission is to make modern agricultural technology easily
            accessible to farmers. We aim to provide a simple, reliable, and fast
            solution for early disease detection.
          </p>

          <p>
            By combining artificial intelligence with agriculture, we help
            minimize crop loss, improve decision-making, and support farmers in
            maintaining healthy crops.
          </p>
        </div>

        {/* VISION */}
        <div style={{ marginTop: "40px" }}>
          <h2 style={{ color: "#2e7d32", fontWeight: "bold" }}>
            🌍 Our Vision
          </h2>
          <p>
            Our vision is to build a smarter and more sustainable agricultural
            ecosystem where farmers can rely on technology for better productivity
            and efficiency.
          </p>

          <p>
            In the future, we aim to expand support for multiple crops, regional
            languages, and real-time disease detection.
          </p>
        </div>

        {/* CONTACT */}
        <div style={{ marginTop: "40px" }}>
          <h2 style={{ color: "#2e7d32", fontWeight: "bold" }}>
            📞 Contact & Support
          </h2>

          <div
            style={{
              background: "#e8f5e9",
              padding: "25px",
              borderRadius: "10px",
            }}
          >
            <p><strong>Email:</strong> agrobytes.support@gmail.com</p>
            <p><strong>Phone:</strong> +91 9876543210</p>

            <p><strong>Follow us:</strong></p>
            <p>
              <a href="#" style={{ color: "#1b5e20", textDecoration: "none" }}>🌐 Website</a> |{" "}
              <a href="#" style={{ color: "#1b5e20", textDecoration: "none" }}>📘 Facebook</a> |{" "}
              <a href="#" style={{ color: "#1b5e20", textDecoration: "none" }}>🐦 Twitter</a> |{" "}
              <a href="#" style={{ color: "#1b5e20", textDecoration: "none" }}>📸 Instagram</a>
            </p>
          </div>
        </div>

      </div>
    
  );
}

export default About;