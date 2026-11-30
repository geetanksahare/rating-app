export default function Field({ label, name, type = 'text', value, onChange, error, children }) {
  return (
    <div className="field">
      <label>{label}</label>
      {children || <input name={name} type={type} value={value} onChange={onChange} />}
      {error && <small className="error">{error}</small>}
    </div>
  );
}