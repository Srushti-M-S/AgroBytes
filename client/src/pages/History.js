// import Navbar from "../components/Navbar";

// export default function History() {
//   return (
//     <>
//       <Navbar />

//       <div className="container text-center mt-5">
//         <div className="glass-card">
//           <h3 className="text-success">📜 History</h3>
//           <p>Feature coming soon...</p>
//         </div>
//       </div>
//     </>
//   );
// }

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchHistory = async () => {
    try {
      const res = await fetch("http://localhost:5000/history");
      const data = await res.json();
      setHistory(data);
    } catch (err) {
      console.error("Failed to fetch history", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchHistory(); }, []);

  const deleteRecord = async (id) => {
    if (!window.confirm("Delete this record?")) return;
    await fetch(`http://localhost:5000/history/${id}`, { method: "DELETE" });
    setHistory((prev) => prev.filter((r) => r._id !== id));
  };

  return (
    <div style={{
        background: "linear-gradient(to right, #66c380, #429458)",
        minHeight: "100vh",
        fontFamily: "Segoe UI, sans-serif",
      }}>
      <Navbar />

      <div style={{ background: "linear-gradient(135deg, #2e7d32, #43a047)", padding: "25px", textAlign: "center", color: "white" }}>
        <h1 style={{ margin: 0 }}>📋 Analysis History</h1>
        <p style={{ margin: "6px 0 0", opacity: 0.85, fontSize: "14px" }}>All records from MongoDB</p>
      </div>

      <div style={{ maxWidth: "800px", margin: "30px auto", padding: "0 16px" }}>
        <button onClick={() => navigate("/upload")} style={{ ...btnStyle, marginBottom: "20px" }}>
          + New Analysis
        </button>

        {loading && <p style={{ textAlign: "center", color: "#888" }}>Loading from database...</p>}
        {!loading && history.length === 0 && (
          <p style={{ textAlign: "center", color: "#888" }}>No records yet. Upload an image to get started!</p>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {history.map((record) => {
            const isHealthy = record.disease?.toLowerCase().includes("healthy");
            return (
              <div key={record._id} style={cardStyle}>
                <div style={{ display: "flex", gap: "16px", alignItems: "center", flexWrap: "wrap" }}>

                  {/* Image thumbnail */}
                  {record.image_base64 && (
                    <img
                      src={`data:image/jpeg;base64,${record.image_base64}`}
                      alt="leaf"
                      style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "10px", border: "1px solid #ddd", flexShrink: 0 }}
                    />
                  )}

                  {/* Info */}
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                      <h3 style={{ margin: 0, color: "#1b5e20" }}>🌱 {record.name}</h3>
                      <span style={{
                        padding: "3px 10px", borderRadius: "12px", fontSize: "12px", fontWeight: "600",
                        background: isHealthy ? "#e8f5e9" : "#fdecea",
                        color: isHealthy ? "#2e7d32" : "#c62828",
                      }}>
                        {record.disease}
                      </span>
                    </div>
                    <p style={{ margin: "6px 0 2px", fontSize: "14px", color: "#555" }}>💊 {record.treatment}</p>
                    <p style={{ margin: 0, fontSize: "12px", color: "#aaa" }}>🕐 {record.timestamp}</p>
                  </div>

                  {/* Delete button */}
                  <button
                    onClick={() => deleteRecord(record._id)}
                    style={{ padding: "8px 14px", borderRadius: "8px", border: "1px solid #ef9a9a", background: "#fdecea", color: "#c62828", cursor: "pointer", fontSize: "13px", flexShrink: 0 }}
                  >
                    🗑 Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const cardStyle = { background: "white", borderRadius: "12px", padding: "16px 20px", border: "1px solid #e0e0e0", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" };
const btnStyle = { padding: "11px 22px", borderRadius: "25px", border: "none", background: "linear-gradient(to right, #43cea2, #185a9d)", color: "white", fontSize: "15px", cursor: "pointer", fontWeight: "600" };