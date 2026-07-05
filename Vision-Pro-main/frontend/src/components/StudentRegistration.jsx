import { useState } from "react";
import api from "../services/api";

function parseEmbedding(input) {
  return input
    .split(",")
    .map((item) => Number(item.trim()))
    .filter((value) => !Number.isNaN(value));
}

function StudentRegistration({ onRegistered }) {
  const [formData, setFormData] = useState({
    student_code: "RS-101",
    full_name: "Aarav Menon",
    department: "Research",
    year_of_study: "M.Tech",
    embeddingText: "0.1,0.2,0.3,0.4,0.5,0.6,0.1,0.2",
  });
  const [status, setStatus] = useState("");

  const updateValue = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("");

    try {
      const payload = {
        student_code: formData.student_code,
        full_name: formData.full_name,
        department: formData.department,
        year_of_study: formData.year_of_study,
        embedding: parseEmbedding(formData.embeddingText),
      };

      await api.post("/students", payload);
      setStatus("Student registered with facial embedding dataset.");
      onRegistered();
    } catch (error) {
      setStatus(error.response?.data?.detail || "Student registration failed.");
    }
  };

  return (
    <section className="panel">
      <h2>Student Face Dataset Registration</h2>
      <form onSubmit={handleSubmit} className="grid-form">
        <label>Student Code</label>
        <input
          value={formData.student_code}
          onChange={(e) => updateValue("student_code", e.target.value)}
          required
        />

        <label>Full Name</label>
        <input
          value={formData.full_name}
          onChange={(e) => updateValue("full_name", e.target.value)}
          required
        />

        <label>Department</label>
        <input
          value={formData.department}
          onChange={(e) => updateValue("department", e.target.value)}
          required
        />

        <label>Year of Study</label>
        <input
          value={formData.year_of_study}
          onChange={(e) => updateValue("year_of_study", e.target.value)}
          required
        />

        <label>Embedding Vector (comma separated)</label>
        <textarea
          value={formData.embeddingText}
          onChange={(e) => updateValue("embeddingText", e.target.value)}
          rows={4}
          required
        />

        <button type="submit">Register Student</button>
      </form>
      {status ? <p className="status-text">{status}</p> : null}
    </section>
  );
}

export default StudentRegistration;
