import { useEffect, useState } from "react";
import api from "../services/api";

function StudentsDetailsPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const response = await api.get("/students");
      setStudents(response.data);
    } catch (error) {
      console.error("Failed to fetch students:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredStudents = students.filter(
    (student) =>
      student.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.student_code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="panel">
      <h2>All Students Details</h2>
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by name or student code..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button onClick={fetchStudents}>Refresh</button>
      </div>

      {loading ? (
        <p>Loading students data...</p>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Student Code</th>
                <th>Full Name</th>
                <th>Department</th>
                <th>Year of Study</th>
                <th>Registered Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>{student.student_code}</td>
                    <td>{student.full_name}</td>
                    <td>{student.department}</td>
                    <td>{student.year_of_study}</td>
                    <td>{new Date(student.created_at).toLocaleDateString()}</td>
                    <td>
                      <span className="status-pill authorized">Active</span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6}>No students found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      <div className="stats">
        <p>Total Students Registered: <strong>{filteredStudents.length}</strong></p>
      </div>
    </section>
  );
}

export default StudentsDetailsPage;
