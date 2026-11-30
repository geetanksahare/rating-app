import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { errMsg } from '../api';
import { validate } from '../validators';
import Field from '../components/Field';

export default function AddStore() {
  const nav = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', address: '', ownerId: '' });
  const [owners, setOwners] = useState([]);
  const [errors, setErrors] = useState({});
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/admin/users', { params: { role: 'OWNER' } }).then((r) => setOwners(r.data));
  }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    const found = validate(form, { name: 'name', email: 'email', address: 'address' });
    setErrors(found);
    if (Object.keys(found).length) return;
    try {
      const body = { name: form.name, email: form.email, address: form.address };
      if (form.ownerId) body.ownerId = Number(form.ownerId);
      await api.post('/admin/stores', body);
      nav('/admin/stores');
    } catch (err) {
      setError(errMsg(err));
    }
  };

  return (
    <form className="form-box" onSubmit={submit}>
      <h2>Add Store</h2>
      {error && <p className="error">{error}</p>}
      <Field label="Store name (20 to 60 characters)" name="name" value={form.name} onChange={change} error={errors.name} />
      <Field label="Store email" name="email" value={form.email} onChange={change} error={errors.email} />
      <Field label="Address" name="address" value={form.address} onChange={change} error={errors.address} />
      <Field label="Store owner (optional)">
        <select name="ownerId" value={form.ownerId} onChange={change}>
          <option value="">No owner</option>
          {owners.map((o) => <option key={o.id} value={o.id}>{o.name} ({o.email})</option>)}
        </select>
      </Field>
      <button type="submit">Add Store</button>
    </form>
  );
}