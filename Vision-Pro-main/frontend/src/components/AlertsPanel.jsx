function AlertsPanel({ alerts }) {
  return (
    <section className="panel table-panel">
      <h2>Unauthorized Access Alerts</h2>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Time</th>
              <th>Recipient</th>
              <th>Channel</th>
              <th>Status</th>
              <th>Message</th>
            </tr>
          </thead>
          <tbody>
            {alerts.map((alert) => (
              <tr key={alert.id}>
                <td>{new Date(alert.event_time).toLocaleString()}</td>
                <td>{alert.recipient}</td>
                <td>{alert.channel}</td>
                <td>{alert.status}</td>
                <td>{alert.message}</td>
              </tr>
            ))}
            {alerts.length === 0 ? (
              <tr>
                <td colSpan={5}>No unauthorized alerts have been generated yet.</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default AlertsPanel;
