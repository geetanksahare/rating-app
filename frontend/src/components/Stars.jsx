export default function Stars({ value, empty = 'Not rated' }) {
  if (value == null) return <span className="muted">{empty}</span>;
  const n = Number(value);
  return (
    <span className="stars" title={`${n} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= Math.round(n) ? 'on' : ''}>★</span>
      ))}
      <b>{Number.isInteger(n) ? n : n.toFixed(1)}</b>
    </span>
  );
}