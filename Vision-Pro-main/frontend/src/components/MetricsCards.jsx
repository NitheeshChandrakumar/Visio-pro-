function MetricsCards({ metrics }) {
  const cards = [
    { label: "Total Entries Today", value: metrics.total_entries_today, color: "blue" },
    { label: "Authorized Entries", value: metrics.authorized_entries_today, color: "green" },
    { label: "Unauthorized Entries", value: metrics.unauthorized_entries_today, color: "red" },
    { label: "Unique Students", value: metrics.unique_students_today, color: "purple" },
  ];

  return (
    <section className="card-grid">
      {cards.map((card) => (
        <article key={card.label} className={`metric-card ${card.color}`}>
          <h3>{card.value}</h3>
          <p>{card.label}</p>
        </article>
      ))}
    </section>
  );
}

export default MetricsCards;
