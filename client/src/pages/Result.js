// import Navbar from "../components/Navbar";

// export default function Result() {
//   const data = JSON.parse(localStorage.getItem("result"));

//   if (!data) return <p className="text-center mt-5">No Data</p>;

//   return (
//     <>
//       <Navbar />

//       <div className="container mt-5 text-center">
//         <div className="glass-card mx-auto" style={{ maxWidth: "400px" }}>
//           <h3 className="text-success">🌱 Analysis Result</h3>

//           <p><b>Crop:</b> {data.crop}</p>
//           <p><b>Disease:</b> {data.disease}</p>
//           <p><b>Confidence:</b> {data.confidence}</p>

//           <div className="alert alert-success mt-3">
//             💡 {data.advice}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// import { useEffect, useState } from "react";
// import Navbar from "../components/Navbar";
// import axios from "axios";

// export default function Result() {
//   const [data, setData] = useState(null);

//   useEffect(() => {
//     axios.get("http://localhost:5000/result/latest")
//       .then(res => setData(res.data))
//       .catch(err => console.log(err));
//   }, []);

//   if (!data) return <h3 className="text-center mt-5">Loading...</h3>;

//   return (
//     <>
//       <Navbar />

//       <div className="container mt-5 text-center">
//         <div className="card shadow p-4">

//           <h3 className="text-success">🌱 Analysis Result</h3>

//           <p><b>Crop:</b> {data.crop}</p>
//           <p><b>Disease:</b> {data.disease}</p>
//           <p><b>Confidence:</b> {data.confidence}</p>

//           <div className="alert alert-success">
//             💡 {data.advice}
//           </div>

//           <p className="text-muted mt-2">
//             {new Date(data.createdAt).toLocaleString()}
//           </p>

//         </div>
//       </div>
//     </>
//   );
// }

// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";

// export default function Result() {
//   const [data, setData] = useState(null);
//   const [imgSrc, setImgSrc] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const storedResult = localStorage.getItem("result");
//     const storedHistory = localStorage.getItem("history");

//     if (storedResult) {
//       setData(JSON.parse(storedResult));
//     }

//     // Get the most recent image from history
//     if (storedHistory) {
//       const history = JSON.parse(storedHistory);
//       if (history.length > 0) {
//         setImgSrc(history[history.length - 1].image);
//       }
//     }
//   }, []);

//   if (!data) {
//     return (
//       <div>
//         <Navbar />
//         <div style={{
//           display: "flex",
//           flexDirection: "column",
//           alignItems: "center",
//           justifyContent: "center",
//           minHeight: "80vh",
//           gap: "16px"
//         }}>
//           <p style={{ fontSize: "18px", color: "#666" }}>No result found.</p>
//           <button
//             onClick={() => navigate("/upload")}
//             style={btnStyle}
//           >
//             ← Upload an Image
//           </button>
//         </div>
//       </div>
//     );
//   }

//   const isHealthy =
//     data.disease?.toLowerCase() === "healthy" ||
//     data.disease?.toLowerCase().includes("healthy");

//   return (
//     <div style={{ background: "#f4f7f4", minHeight: "100vh" }}>
//       <Navbar />

//       {/* Page Header */}
//       <div style={{
//         background: "linear-gradient(135deg, #2e7d32, #43a047)",
//         padding: "30px 20px",
//         textAlign: "center",
//         color: "white",
//       }}>
//         <h1 style={{ margin: 0, fontSize: "26px" }}>🌿 Crop Analysis Result</h1>
//         <p style={{ margin: "6px 0 0", opacity: 0.85, fontSize: "14px" }}>
//           AI-powered plant disease detection
//         </p>
//       </div>

//       {/* Main Content */}
//       <div style={{
//         maxWidth: "700px",
//         margin: "30px auto",
//         padding: "0 16px",
//         display: "flex",
//         flexDirection: "column",
//         gap: "20px",
//       }}>

//         {/* Image + Status Card */}
//         <div style={cardStyle}>
//           <div style={{ display: "flex", gap: "20px", alignItems: "center", flexWrap: "wrap" }}>
//             {imgSrc && (
//               <img
//                 src={imgSrc}
//                 alt="Uploaded leaf"
//                 style={{
//                   width: "130px",
//                   height: "130px",
//                   objectFit: "cover",
//                   borderRadius: "12px",
//                   border: "2px solid #e0e0e0",
//                   flexShrink: 0,
//                 }}
//               />
//             )}
//             <div>
//               <p style={{ margin: "0 0 6px", fontSize: "13px", color: "#888", textTransform: "uppercase", letterSpacing: "0.5px" }}>
//                 Crop Detected
//               </p>
//               <h2 style={{ margin: "0 0 10px", fontSize: "24px", color: "#1b5e20" }}>
//                 🌱 {data.name}
//               </h2>
//               {/* Disease Status Badge */}
//               <span style={{
//                 display: "inline-block",
//                 padding: "5px 14px",
//                 borderRadius: "20px",
//                 fontSize: "14px",
//                 fontWeight: "600",
//                 background: isHealthy ? "#e8f5e9" : "#fdecea",
//                 color: isHealthy ? "#2e7d32" : "#c62828",
//                 border: `1px solid ${isHealthy ? "#a5d6a7" : "#ef9a9a"}`,
//               }}>
//                 {isHealthy ? "✅ Healthy" : `⚠️ ${data.disease}`}
//               </span>
//             </div>
//           </div>
//         </div>

//         {/* Info Cards Grid */}
//         <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
//           <InfoCard
//             icon="🦠"
//             label="Disease"
//             value={data.disease}
//             color={isHealthy ? "#2e7d32" : "#c62828"}
//             bg={isHealthy ? "#e8f5e9" : "#fdecea"}
//           />
//           <InfoCard
//             icon="💊"
//             label="Treatment"
//             value={data.treatment}
//             color="#1565c0"
//             bg="#e3f2fd"
//           />
//         </div>

//         {/* Precautions — full width */}
//         <div style={{ ...cardStyle, borderLeft: "4px solid #f9a825" }}>
//           <p style={{ margin: "0 0 6px", fontSize: "13px", color: "#888", textTransform: "uppercase", letterSpacing: "0.5px" }}>
//             ⚠️ Precautions
//           </p>
//           <p style={{ margin: 0, fontSize: "16px", color: "#333", lineHeight: "1.6" }}>
//             {data.precautions}
//           </p>
//         </div>

//         {/* Action Buttons */}
//         <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap", paddingBottom: "30px" }}>
//           <button onClick={() => navigate("/upload")} style={btnStyle}>
//             ← Analyze Another
//           </button>
//           <button onClick={() => navigate("/history")} style={{ ...btnStyle, background: "#fff", color: "#2e7d32", border: "2px solid #2e7d32" }}>
//             📋 View History
//           </button>
//         </div>

//       </div>
//     </div>
//   );
// }

// function InfoCard({ icon, label, value, color, bg }) {
//   return (
//     <div style={{ ...cardStyle, background: bg, borderColor: color + "44" }}>
//       <p style={{ margin: "0 0 4px", fontSize: "13px", color: "#666", textTransform: "uppercase", letterSpacing: "0.5px" }}>
//         {icon} {label}
//       </p>
//       <p style={{ margin: 0, fontSize: "15px", fontWeight: "600", color }}>
//         {value}
//       </p>
//     </div>
//   );
// }

// const cardStyle = {
//   background: "white",
//   borderRadius: "12px",
//   padding: "20px",
//   border: "1px solid #e0e0e0",
//   boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
// };

// const btnStyle = {
//   padding: "12px 24px",
//   borderRadius: "25px",
//   border: "none",
//   background: "linear-gradient(to right, #43cea2, #185a9d)",
//   color: "white",
//   fontSize: "15px",
//   cursor: "pointer",
//   fontWeight: "600",
// };

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Result() {
  const [data, setData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem("result");
    if (stored) setData(JSON.parse(stored));
  }, []);

  if (!data) return (
    <div>
      <Navbar />
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        <p>No result found.</p>
        <button onClick={() => navigate("/upload")} style={btnStyle}>← Upload an Image</button>
      </div>
    </div>
  );

  const isHealthy = data.disease?.toLowerCase().includes("healthy");

  return (
    <div style={{ background: "#f4f7f4", minHeight: "100vh" }}>
      <Navbar />

      <div style={{
        background: "linear-gradient(135deg, #2e7d32, #43a047)",
        padding: "30px 20px",
        textAlign: "center",
        color: "white",
      }}>
        <h1 style={{ margin: 0 }}>🌿 Crop Analysis Result</h1>
        <p style={{ margin: "6px 0 0", opacity: 0.85, fontSize: "14px" }}>
          Result saved to database ✅
        </p>
      </div>

      <div style={{ maxWidth: "700px", margin: "30px auto", padding: "0 16px", display: "flex", flexDirection: "column", gap: "20px" }}>

        {/* Image + Crop name */}
        <div style={cardStyle}>
          <div style={{ display: "flex", gap: "20px", alignItems: "center", flexWrap: "wrap" }}>
            {data.preview && (
              <img src={data.preview} alt="leaf"
                style={{ width: "130px", height: "130px", objectFit: "cover", borderRadius: "12px", border: "2px solid #e0e0e0" }} />
            )}
            <div>
              <p style={{ margin: "0 0 6px", fontSize: "13px", color: "#888", textTransform: "uppercase" }}>Crop Detected</p>
              <h2 style={{ margin: "0 0 10px", color: "#1b5e20" }}>🌱 {data.name}</h2>
              <span style={{
                padding: "5px 14px", borderRadius: "20px", fontSize: "14px", fontWeight: "600",
                background: isHealthy ? "#e8f5e9" : "#fdecea",
                color: isHealthy ? "#2e7d32" : "#c62828",
                border: `1px solid ${isHealthy ? "#a5d6a7" : "#ef9a9a"}`,
              }}>
                {isHealthy ? "✅ Healthy" : `⚠️ ${data.disease}`}
              </span>
            </div>
          </div>
        </div>

        {/* Info Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          <InfoCard icon="🦠" label="Disease"   value={data.disease}   color={isHealthy ? "#2e7d32" : "#c62828"} bg={isHealthy ? "#e8f5e9" : "#fdecea"} />
          <InfoCard icon="💊" label="Treatment" value={data.treatment} color="#1565c0" bg="#e3f2fd" />
        </div>

        <div style={{ ...cardStyle, borderLeft: "4px solid #f9a825" }}>
          <p style={{ margin: "0 0 6px", fontSize: "13px", color: "#888", textTransform: "uppercase" }}>⚠️ Precautions</p>
          <p style={{ margin: 0, fontSize: "16px", color: "#333", lineHeight: "1.6" }}>{data.precautions}</p>
        </div>

        {data.id && (
          <p style={{ textAlign: "center", fontSize: "12px", color: "#aaa" }}>
            MongoDB ID: {data.id}
          </p>
        )}

        <div style={{ display: "flex", gap: "12px", justifyContent: "center", paddingBottom: "30px" }}>
          <button onClick={() => navigate("/upload")} style={btnStyle}>← Analyze Another</button>
          <button onClick={() => navigate("/history")} style={{ ...btnStyle, background: "#fff", color: "#2e7d32", border: "2px solid #2e7d32" }}>
            📋 View History
          </button>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ icon, label, value, color, bg }) {
  return (
    <div style={{ ...cardStyle, background: bg, borderColor: color + "44" }}>
      <p style={{ margin: "0 0 4px", fontSize: "13px", color: "#666", textTransform: "uppercase" }}>{icon} {label}</p>
      <p style={{ margin: 0, fontSize: "15px", fontWeight: "600", color }}>{value}</p>
    </div>
  );
}

const cardStyle = { background: "white", borderRadius: "12px", padding: "20px", border: "1px solid #e0e0e0", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" };
const btnStyle = { padding: "12px 24px", borderRadius: "25px", border: "none", background: "linear-gradient(to right, #43cea2, #185a9d)", color: "white", fontSize: "15px", cursor: "pointer", fontWeight: "600" };