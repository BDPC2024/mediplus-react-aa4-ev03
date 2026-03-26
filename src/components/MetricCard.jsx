export default function MetricCard({ title, value, helper }) {
  return (
    <article className="metric-card">
      <p>{title}</p>
      <strong>{value}</strong>
      <span>{helper}</span>
    </article>
  );
}
