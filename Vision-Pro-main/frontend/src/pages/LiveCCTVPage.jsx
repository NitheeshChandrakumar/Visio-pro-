import { useEffect, useState } from "react";
import api from "../services/api";

function LiveCCTVPage() {
  const [cameras, setCameras] = useState([
    { id: "Lab-Gate-Cam-1", status: "active", lastFrame: null },
    { id: "Lab-Door-Cam-2", status: "active", lastFrame: null },
    { id: "Lab-Desk-Cam-3", status: "inactive", lastFrame: null },
  ]);

  const [selectedCamera, setSelectedCamera] = useState("Lab-Gate-Cam-1");

  useEffect(() => {
    const interval = setInterval(() => {
      setCameras((prev) =>
        prev.map((cam) => ({
          ...cam,
          lastFrame: `Frame captured at ${new Date().toLocaleTimeString()}`,
        }))
      );
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="panel">
      <h2>Live CCTV Footages</h2>
      <div className="cctv-layout">
        <div className="camera-list">
          <h3>Cameras</h3>
          {cameras.map((cam) => (
            <button
              key={cam.id}
              className={`camera-button ${selectedCamera === cam.id ? "active" : ""}`}
              onClick={() => setSelectedCamera(cam.id)}
            >
              <span>{cam.id}</span>
              <span className={`status ${cam.status}`}>{cam.status}</span>
            </button>
          ))}
        </div>
        <div className="camera-viewer">
          <div className="video-placeholder">
            <p>📹 Live stream from {selectedCamera}</p>
            <p style={{ fontSize: "0.9rem", marginTop: "0.5rem" }}>
              {cameras.find((c) => c.id === selectedCamera)?.lastFrame || "Initializing..."}
            </p>
          </div>
        </div>
      </div>
      <div className="camera-controls">
        <button>Record</button>
        <button>Snapshot</button>
        <button>Full Screen</button>
      </div>
    </section>
  );
}

export default LiveCCTVPage;
