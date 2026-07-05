import { useEffect, useState } from "react";
import api from "../services/api";

function AttendancePage() {
  const [attendanceData, setAttendanceData] = useState([]);
  const [dateFilter, setDateFilter] = useState(new Date().toISOString().split("T")[0]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchAttendance();
  }, [dateFilter]);

  const fetchAttendance = async () => {
    setLoading(true);
    try {
      const response = await api.get("/monitoring/logs");
      const logs = response.data;

      const filtered = logs.filter((log) => {
        const logDate = new Date(log.event_time).toISOString().split("T")[0];
        return log.student_name && logDate === dateFilter;
      });

      const grouped = {};
      filtered.forEach((log) => {
        if (!grouped[log.student_name]) {
          grouped[log.student_name] = {
            name: log.student_name,
            department: log.department,
            entryTime: log.event_time,
            count: 1,
          };
        } else {
          grouped[log.student_name].count += 1;
        }
      });

      setAttendanceData(Object.values(grouped));
    } catch (error) {
      console.error("Failed to fetch attendance:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="panel">
      <h2>Attendance Records</h2>
      <div className="filter-bar">
        <label>Select Date:</label>
        <input type="date" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} />
        <button onClick={fetchAttendance}>Filter</button>
      </div>

      {loading ? (
        <p>Loading attendance data...</p>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Department</th>
                <th>Entry Time</th>
                <th>Total Entries</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {attendanceData.length > 0 ? (
                attendanceData.map((record, idx) => (
                  <tr key={idx}>
                    <td>{record.name}</td>
                    <td>{record.department}</td>
                    <td>{new Date(record.entryTime).toLocaleString()}</td>
                    <td>{record.count}</td>
                    <td>
                      <span className="status-pill present">Present</span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5}>No attendance records for {dateFilter}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default AttendancePage;
