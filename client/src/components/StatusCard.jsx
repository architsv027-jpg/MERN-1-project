/**
 * Reusable status card for displaying frontend and backend health metadata.
 */
function StatusCard({ title, description, badgeLabel, variant, details }) {
  return (
    <section className="card" aria-label={title}>
      <div className="card-header">
        <h2 className="card-title">{title}</h2>
        <span className={`status-badge status-badge--${variant}`}>
          <span className="status-dot" aria-hidden="true" />
          {badgeLabel}
        </span>
      </div>

      <p className="card-description">{description}</p>

      <ul className="meta-list">
        {details.map(({ label, value }) => (
          <li key={label} className="meta-item">
            <span className="meta-label">{label}</span>
            <code className="meta-value">{value}</code>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default StatusCard;
