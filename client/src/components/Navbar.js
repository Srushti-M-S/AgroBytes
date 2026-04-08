import { Link } from "react-router-dom";

export default function Navbar() {
  return (
//     <nav className="navbar navbar-expand-lg navbar-dark bg-success shadow">
//       <div className="container">
//         <Link className="navbar-brand fw-bold" to="/">
//           🌱 AgriVision
//         </Link>

//         <div>
//           <Link className="btn btn-light mx-2" to="/">Home</Link>
//           {/* <Link className="btn btn-light mx-2" to="/upload">Upload</Link> */}
//           <Link className="btn btn-light mx-2" to="/about">About</Link>
//           <Link className="btn btn-light mx-2" to="/contact">Contact</Link>
//         </div>
//       </div>
//     </nav>
//   );
// }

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
          <h2 style={{ margin: 0 }}>🌱 KrishiCare</h2>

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
  );
}