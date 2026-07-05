function EntryLogTable({ logs }) {
  return (
    <section className="panel table-panel">
      <h2>Lab Entry Records</h2>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Time</th>
              <th>Student</th>
              <th>Department</th>
              <th>Status</th>
              <th>Confidence</th>
              <th>Camera</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((row) => (
              <tr key={row.id}>
                <td>{new Date(row.event_time).toLocaleString()}</td>
                <td>{row.student_name || "Unknown"}</td>
                <td>{row.department || "N/A"}</td>
                <td>
                  <span className={`status-pill ${row.status}`}>{row.status}</span>
                </td>
                <td>{row.confidence.toFixed(3)}</td>
                <td>{row.camera_id}</td>
                <td>{row.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default EntryLogTable;
