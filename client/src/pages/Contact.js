// import { useState } from "react";
// import Navbar from "../components/Navbar";

// export default function Contact() {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     message: ""
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert("Message Sent! 🚀");
//     console.log(form);

//     // reset form
//     setForm({ name: "", email: "", message: "" });
//   };

//   return (
//     <>
//       <Navbar />

//       <div
//         style={{
//           margin: 0,
//           fontFamily: "Arial, sans-serif",
//           background: "linear-gradient(to right, #4ee025, green)",
//           display: "flex",
//           justifyContent: "center",
//           alignItems: "center",
//           height: "100vh",
//         }}
//       >
//         {/* Contact Card */}
//         <div
//           style={{
//             width: "400px",
//             background: "white",
//             padding: "30px",
//             borderRadius: "15px",
//             boxShadow: "0px 10px 25px rgba(0,0,0,0.2)",
//             textAlign: "center",
//           }}
//         >
//           <h2 style={{ color: "#26dc26", marginBottom: "10px" }}>
//             📩 Contact Us
//           </h2>

//           <p style={{ color: "gray", fontSize: "14px" }}>
//             We’d love to hear from you!
//           </p>

//           {/* Form */}
//           <form onSubmit={handleSubmit}>
//             <input
//               type="text"
//               name="name"
//               placeholder="Your Name"
//               required
//               value={form.name}
//               onChange={handleChange}
//               style={{
//                 width: "90%",
//                 padding: "12px",
//                 margin: "10px 0",
//                 borderRadius: "8px",
//                 border: "1px solid #ccc",
//               }}
//             />

//             <input
//               type="email"
//               name="email"
//               placeholder="Your Email"
//               required
//               value={form.email}
//               onChange={handleChange}
//               style={{
//                 width: "90%",
//                 padding: "12px",
//                 margin: "10px 0",
//                 borderRadius: "8px",
//                 border: "1px solid #ccc",
//               }}
//             />

//             <textarea
//               name="message"
//               placeholder="Your Message"
//               rows="4"
//               value={form.message}
//               onChange={handleChange}
//               style={{
//                 width: "90%",
//                 padding: "12px",
//                 margin: "10px 0",
//                 borderRadius: "8px",
//                 border: "1px solid #ccc",
//                 resize: "none",
//               }}
//             ></textarea>

//             <button
//               type="submit"
//               style={{
//                 width: "95%",
//                 padding: "12px",
//                 border: "none",
//                 borderRadius: "25px",
//                 background: "linear-gradient(to right, #639de8, #1608e7)",
//                 color: "white",
//                 fontSize: "16px",
//                 cursor: "pointer",
//                 transition: "0.3s",
//               }}
//               onMouseOver={(e) =>
//                 (e.target.style.transform = "scale(1.05)")
//               }
//               onMouseOut={(e) =>
//                 (e.target.style.transform = "scale(1)")
//               }
//             >
//               🚀 Send Message
//             </button>
//           </form>
//         </div>
//       </div>
//     </>
//   );
// }

import React from "react";
import Navbar from "../components/Navbar";

function Contact() {
  return (
    <div
      style={{
        background: "linear-gradient(to right, #66c380, #429458)",
        minHeight: "100vh",
        fontFamily: "Segoe UI, sans-serif",
      }}
    >
      <Navbar />
      {/* Navbar */}
      {/* <nav className="navbar navbar-expand-lg navbar-dark bg-success">
        <div className="container">
          <span className="navbar-brand fw-bold">🌱 KrishiCare</span>
          <div>
            <a className="nav-link text-white" href="/">
              Home
            </a>
          </div>
        </div>
      </nav> */}

      {/* Contact Section */}
      <div className="container mt-5">
        <h2 className="text-center mb-5 fw-bold text-success">
          👨‍🌾 Contact Our Experts
        </h2>

        <div className="row">

          {/* Card 1 */}
          <div className="col-md-4">
            <div className="card text-center p-3 shadow-sm mb-4">
              <img
                src="/expert1.jpeg"
                alt="Expert 1"
                style={{
                  width: "150px",
                  height: "150px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  margin: "0 auto",
                  border: "4px solid #2e7d32",
                }}
              />
              <h5 className="mt-3 fw-bold text-success">
                Dr. Shubham Isokar
              </h5>
              <p className="fw-bold text-success">+91 9876543210</p>
              <p>🎓 PhD in Agricultural Science</p>
              <p>🏆 20+ years experience, Govt. Advisor</p>
              <p>Expert in crop disease management and soil health.</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col-md-4">
            <div className="card text-center p-3 shadow-sm mb-4">
              <img
                src="/sivakumar.jpg"
                alt="Expert 2"
                style={{
                  width: "150px",
                  height: "150px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  margin: "0 auto",
                  border: "4px solid #2e7d32",
                }}
              />
              <h5 className="mt-3 fw-bold text-success">
                Dr. Sivakumar
              </h5>
              <p className="fw-bold text-success">+91 9123456780</p>
              <p>🎓 MSc in Plant Pathology</p>
              <p>🏆 Best Agronomist 2022</p>
              <p>Specialist in plant diseases and organic farming.</p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="col-md-4">
            <div className="card text-center p-3 shadow-sm mb-4">
              <img
                src="/naik,_mk.jpg"
                alt="Expert 3"
                style={{
                  width: "150px",
                  height: "150px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  margin: "0 auto",
                  border: "4px solid #2e7d32",
                }}
              />
              <h5 className="mt-3 fw-bold text-success">
                Dr. Manjunath K. Naik
              </h5>
              <p className="fw-bold text-success">+91 9988776655</p>
              <p>🎓 BSc Agriculture</p>
              <p>🏆 10+ years field experience</p>
              <p>Helps farmers with modern irrigation techniques.</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Contact;