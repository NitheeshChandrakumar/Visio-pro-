import { useEffect, useState } from "react";
import api from "../services/api";

function HomePage() {
  const [metrics, setMetrics] = useState({
    total_entries_today: 0,
    authorized_entries_today: 0,
    unauthorized_entries_today: 0,
    unique_students_today: 0,
  });
  const [recentLogs, setRecentLogs] = useState([]);

  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [metricsResult, logsResult] = await Promise.all([
        api.get("/monitoring/metrics"),
        api.get("/monitoring/logs"),
      ]);
      setMetrics(metricsResult.data);
      setRecentLogs(logsResult.data.slice(0, 10));
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
    }
  };

  const cards = [
    { label: "Total Entries Today", value: metrics.total_entries_today, color: "blue" },
    { label: "Authorized Entries", value: metrics.authorized_entries_today, color: "green" },
    { label: "Unauthorized Entries", value: metrics.unauthorized_entries_today, color: "red" },
    { label: "Unique Students", value: metrics.unique_students_today, color: "purple" },
  ];

  return (
    <>
      <section className="card-grid">
        {cards.map((card) => (
          <article key={card.label} className={`metric-card ${card.color}`}>
            <h3>{card.value}</h3>
            <p>{card.label}</p>
          </article>
        ))}
      </section>

      <section className="panel">
        <h2>Recent Lab Entries</h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Time</th>
                <th>Student</th>
                <th>Department</th>
                <th>Status</th>
                <th>Confidence</th>
              </tr>
            </thead>
            <tbody>
              {recentLogs.length > 0 ? (
                recentLogs.map((log) => (
                  <tr key={log.id}>
                    <td>{new Date(log.event_time).toLocaleString()}</td>
                    <td>{log.student_name || "Unknown"}</td>
                    <td>{log.department || "N/A"}</td>
                    <td>
                      <span className={`status-pill ${log.status}`}>{log.status}</span>
                    </td>
                    <td>{log.confidence.toFixed(3)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5}>No entries recorded yet today</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

export default HomePage;
