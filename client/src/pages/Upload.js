// import Navbar from "../components/Navbar";
// import { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// export default function Upload() {
//   const [image, setImage] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   const handleUpload = async () => {
//     if (!image) return alert("Upload an image!");

//     const formData = new FormData();
//     formData.append("image", image);

//     setLoading(true);

//     const res = await axios.post("http://localhost:5001/upload", formData);
//     localStorage.setItem("result", JSON.stringify(res.data));

//     setLoading(false);
//     navigate("/Result");
//   };

//   return (
//     <>
//       <Navbar />

//       <div className="container mt-5 text-center">
//         <div className="glass-card mx-auto" style={{ maxWidth: "400px" }}>
//           <h3 className="text-success">Upload Crop Image</h3>

//           <input
//             type="file"
//             className="form-control mt-3"
//             onChange={(e) => setImage(e.target.files[0])}
//           />

//           <button
//             className="btn btn-green mt-3 w-100"
//             onClick={handleUpload}
//           >
//             {loading ? "Analyzing..." : "Analyze"}
//           </button>
//         </div>
//       </div>
//     </>
//   );
// }

// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";

// export default function Upload() {
//   const [image, setImage] = useState(null);
//   const [preview, setPreview] = useState(null);

//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     const file = e.target.files[0];

//     if (!file) return;

//     setImage(file);
//     setPreview(URL.createObjectURL(file));
//   };

//   const uploadImage = async () => {
//     if (!image) {
//       alert("Please select an image");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("file", image);

//     try {
//       const res = await fetch("http://localhost:5000/predict", {
//         method: "POST",
//         body: formData,
//       });
//       if (!res.ok){
//          throw new Error("Upload failed");
//       }

//       const data = await res.json();

//       // ✅ Store result
//       localStorage.setItem("result", JSON.stringify(data));

//       // ✅ Store history
//       let history = JSON.parse(localStorage.getItem("history")) || [];

//       history.push({
//   name: data.name || "Unknown Crop",
//   disease: data.disease || "No data",
//   treatment: data.treatment || "No data",
//   precautions: data.precautions || "No data",
//         date: new Date().toLocaleString(),
//         image: preview,
//       });

//       localStorage.setItem("history", JSON.stringify(history));

//       // ✅ Navigate to result page
//       navigate("/result");

//     } catch (err) {
//       console.error(err);
//       alert("Error uploading image");
//     }
//   };

//   return (
//     <>
//       <Navbar />

//       <div
//         style={{
//           margin: 0,
//           fontFamily: "Arial, sans-serif",
//           background: "linear-gradient(to right, #56ab2f, #a8e063)",
//           minHeight: "100vh",
//         }}
//       >
//         {/* Header */}
//         <div
//           style={{
//             background: "rgba(0,0,0,0.7)",
//             padding: "15px",
//             textAlign: "center",
//             color: "white",
//           }}
//         >
//           <h1>🌿 Upload Leaf Image</h1>
//         </div>

//         {/* Card */}
//         <div
//           style={{
//             width: "400px",
//             margin: "80px auto",
//             padding: "30px",
//             background: "white",
//             borderRadius: "15px",
//             textAlign: "center",
//             boxShadow: "0px 8px 20px rgba(0,0,0,0.2)",
//           }}
//         >
//           <h2 style={{ color: "#2e7d32" }}>Detect Crop Disease</h2>
//           <p style={{ color: "gray" }}>Upload a clear leaf image</p>

//           {/* Input */}
//           <input
//             type="file"
//             onChange={handleChange}
//             style={{
//               padding: "10px",
//               borderRadius: "10px",
//               border: "1px solid #ccc",
//               width: "90%",
//               margin: "15px 0",
//             }}
//           />

//           {/* Button */}
//           <button
//             onClick={uploadImage}
//             style={{
//               padding: "12px 25px",
//               border: "none",
//               borderRadius: "25px",
//               background: "linear-gradient(to right, #43cea2, #185a9d)",
//               color: "white",
//               fontSize: "16px",
//               cursor: "pointer",
//               transition: "0.3s",
//             }}
//             onMouseOver={(e) =>
//               (e.target.style.transform = "scale(1.05)")
//             }
//             onMouseOut={(e) =>
//               (e.target.style.transform = "scale(1)")
//             }
//           >
//             🔍 Analyze Image
//           </button>

//           {/* Preview */}
//           {preview && (
//             <img
//               src={preview}
//               alt="preview"
//               style={{
//                 display: "block",
//                 margin: "20px auto",
//                 width: "220px",
//                 borderRadius: "10px",
//                 border: "2px solid #ddd",
//               }}
//             />
//           )}
//         </div>
//       </div>
//     </>
//   );
// }

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
// import { Link } from "react-router-dom";

export default function Upload() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const uploadImage = async () => {
    if (!image) return alert("Please select an image");

    const formData = new FormData();
    formData.append("file", image);
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/predict", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Upload failed");

      const data = await res.json();

      // Store result in localStorage for Result page
      localStorage.setItem("result", JSON.stringify({ ...data, preview }));

      navigate("/result");
    } catch (err) {
      console.error(err);
      alert("Error uploading image. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <> <div style={{
        background: "linear-gradient(to right, #66c380, #429458)",
        minHeight: "100vh",
        fontFamily: "Segoe UI, sans-serif",
      }}>
      <Navbar />
      <div style={{
        margin: 0,
        fontFamily: "Arial, sans-serif",
        background: "linear-gradient(to right, #56ab2f, #a8e063)",
        minHeight: "100vh",
      }}>
        <div style={{
          background: "rgba(0,0,0,0.7)",
          padding: "15px",
          textAlign: "center",
          color: "white",
        }}>
          <h1>🌿 Upload Leaf Image</h1>
        </div>

        <div style={{
          width: "400px",
          margin: "80px auto",
          padding: "30px",
          background: "white",
          borderRadius: "15px",
          textAlign: "center",
          boxShadow: "0px 8px 20px rgba(0,0,0,0.2)",
        }}>
          <h2 style={{ color: "#2e7d32" }}>Detect Crop Disease</h2>
          <p style={{ color: "gray" }}>Upload a clear leaf image</p>

          <input
            type="file"
            accept="image/*"
            onChange={handleChange}
            style={{
              padding: "10px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              width: "90%",
              margin: "15px 0",
            }}
          />

          <button
            onClick={uploadImage}
            disabled={loading}
            style={{
              padding: "12px 25px",
              border: "none",
              borderRadius: "25px",
              background: loading
                ? "#aaa"
                : "linear-gradient(to right, #43cea2, #185a9d)",
              color: "white",
              fontSize: "16px",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "⏳ Analyzing..." : "🔍 Analyze Image"}
          </button>

          {preview && (
            <img
              src={preview}
              alt="preview"
              style={{
                display: "block",
                margin: "20px auto",
                width: "220px",
                borderRadius: "10px",
                border: "2px solid #ddd",
              }}
            />
          )}
        </div>
      </div>
      </div>
    </>
  );
}