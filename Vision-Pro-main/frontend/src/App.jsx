import { useEffect, useState } from "react";
import AlertsPanel from "./components/AlertsPanel";
import EntryLogTable from "./components/EntryLogTable";
import LoginPanel from "./components/LoginPanel";
import MetricsCards from "./components/MetricsCards";
import RecognitionPanel from "./components/RecognitionPanel";
import StudentRegistration from "./components/StudentRegistration";
import HomePage from "./pages/HomePage";
import LiveCCTVPage from "./pages/LiveCCTVPage";
import AttendancePage from "./pages/AttendancePage";
import StudentsDetailsPage from "./pages/StudentsDetailsPage";
import api, { setAuthToken } from "./services/api";

const emptyMetrics = {
  total_entries_today: 0,
  authorized_entries_today: 0,
  unauthorized_entries_today: 0,
  unique_students_today: 0,
};

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(Boolean(localStorage.getItem("token")));
  const [currentPage, setCurrentPage] = useState("home");
  const [metrics, setMetrics] = useState(emptyMetrics);
  const [logs, setLogs] = useState([]);
  const [alerts, setAlerts] = useState([]);

  const fetchDashboard = async () => {
    if (!isLoggedIn) {
      return;
    }

    try {
      const [metricsResult, logsResult, alertsResult] = await Promise.all([
        api.get("/monitoring/metrics"),
        api.get("/monitoring/logs"),
        api.get("/monitoring/alerts"),
      ]);
      setMetrics(metricsResult.data);
      setLogs(logsResult.data);
      setAlerts(alertsResult.data);
    } catch (_error) {
      setMetrics(emptyMetrics);
      setLogs([]);
      setAlerts([]);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, [isLoggedIn]);

  const logout = () => {
    setAuthToken("");
    setIsLoggedIn(false);
    setMetrics(emptyMetrics);
    setLogs([]);
    setAlerts([]);
  };

  return (
    <div className="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">AI Security Platform</p>
          <h1>Research Lab Entry Monitoring System</h1>
          <p>
            Real-time facial recognition, automated entry logs, unauthorized access alerts,
            and lab usage reporting.
          </p>
        </div>
        {isLoggedIn ? (
          <button className="secondary" onClick={logout}>
            Sign Out
          </button>
        ) : null}
      </header>

      {!isLoggedIn ? (
        <LoginPanel onLogin={setIsLoggedIn} />
      ) : (
        <>
          <nav className="dashboard-nav">
            <button
              className={`nav-button ${currentPage === "home" ? "active" : ""}`}
              onClick={() => setCurrentPage("home")}
            >
              🏠 Home
            </button>
            <button
              className={`nav-button ${currentPage === "cctv" ? "active" : ""}`}
              onClick={() => setCurrentPage("cctv")}
            >
              📹 Live CCTV
            </button>
            <button
              className={`nav-button ${currentPage === "attendance" ? "active" : ""}`}
              onClick={() => setCurrentPage("attendance")}
            >
              📋 Attendance
            </button>
            <button
              className={`nav-button ${currentPage === "students" ? "active" : ""}`}
              onClick={() => setCurrentPage("students")}
            >
              👥 Students
            </button>
          </nav>

          <main className="dashboard-layout">
            {currentPage === "home" && <HomePage />}
            {currentPage === "cctv" && <LiveCCTVPage />}
            {currentPage === "attendance" && <AttendancePage />}
            {currentPage === "students" && <StudentsDetailsPage />}
          </main>
        </>
      )}
    </div>
  );
}

export default App;
