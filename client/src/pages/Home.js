// import Navbar from "../components/Navbar";
// import { useNavigate } from "react-router-dom";

// export default function Home() {
//   const navigate = useNavigate();

//   return (
//     <>
//       <Navbar />

//       <div className="container text-center mt-5">
//         <h1 className="display-3 text-success fw-bold">
//           🌿 Smart Crop Detection
//         </h1>

//         <p className="lead mt-3">
//           Upload crop images and get instant AI-based analysis
//         </p>

//         <button
//           className="btn btn-success btn-lg mt-4"
//           onClick={() => navigate("/upload")}
//         >
//           Start Now 🚀
//         </button>
//       </div>
//     </>
//   );
// }
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div
      style={{
        margin: 0,
        fontFamily: "Arial, sans-serif",
        height: "100vh",
        background: "url('/farm.jpg') no-repeat center center fixed",
        backgroundSize: "cover",
      }}
    >
      {/* Overlay */}
      <div
        style={{
          background: "rgba(0,0,0,0.5)",
          height: "100%",
          width: "100%",
        }}
      >
        {/* Navbar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "15px 40px",
            position: "sticky",
            top: 0,
            backdropFilter: "blur(10px)",
            background: "rgba(0,0,0,0.5)",
            color: "white",
            zIndex: 1000,
          }}
        >
          <h2 style={{ margin: 0 }}>🌱 KrishiMitra</h2>

          <div style={{ display: "flex", gap: "25px" }}>
            <Link style={{ color: "#a8e063", textDecoration: "none", fontWeight: "bold" }} to="/">
              Home
            </Link>

            <Link style={{ color: "white", textDecoration: "none" }} to="/upload">
              Detect
            </Link>

            <Link style={{ color: "white", textDecoration: "none" }} to="/history">
              History
            </Link>

            <Link style={{ color: "white", textDecoration: "none" }} to="/about">
              About
            </Link>

            <Link style={{ color: "white", textDecoration: "none" }} to="/contact">
              Contact
            </Link>
          </div>
        </div>

        {/* Center Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            height: "80%",
            color: "white",
            textAlign: "center",
          }}
        >
          <h1 style={{ fontSize: "50px" }}>
            Smart Crop Disease Detection
          </h1>

          <p style={{ fontSize: "18px" }}>
            Upload leaf image & get instant results
          </p>

          <Link
            to="/upload"
            style={{
              marginTop: "20px",
              padding: "12px 25px",
              background: "linear-gradient(to right, #56ab2f, #a8e063)",
              color: "white",
              textDecoration: "none",
              borderRadius: "25px",
              fontSize: "18px",
              transition: "0.3s",
            }}
          >
            🚀 Start Detection
          </Link>
        </div>
      </div>
    </div>
  );
}