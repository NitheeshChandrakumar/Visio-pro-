import { useState } from "react";
import api from "../services/api";

function RecognitionPanel({ onNewEvent }) {
  const [cameraId, setCameraId] = useState("Lab-Gate-Cam-1");
  const [embeddingText, setEmbeddingText] = useState("0.1,0.2,0.3,0.4,0.5,0.6,0.1,0.2");
  const [response, setResponse] = useState("");

  const triggerRecognition = async () => {
    const embedding = embeddingText
      .split(",")
      .map((value) => Number(value.trim()))
      .filter((value) => !Number.isNaN(value));

    try {
      const result = await api.post("/monitoring/recognize", {
        camera_id: cameraId,
        embedding,
      });
      setResponse(JSON.stringify(result.data, null, 2));
      onNewEvent();
    } catch (error) {
      setResponse(JSON.stringify(error.response?.data || { detail: "Recognition failed" }, null, 2));
    }
  };

  return (
    <section className="panel">
      <h2>Real-Time Recognition Feed Simulation</h2>
      <label>Camera ID</label>
      <input value={cameraId} onChange={(e) => setCameraId(e.target.value)} />
      <label>Detected Face Embedding</label>
      <textarea value={embeddingText} onChange={(e) => setEmbeddingText(e.target.value)} rows={4} />
      <button onClick={triggerRecognition}>Process Entry Event</button>
      {response ? <pre className="response-box">{response}</pre> : null}
    </section>
  );
}

export default RecognitionPanel;
