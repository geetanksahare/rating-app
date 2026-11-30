import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { errMsg } from '../api';
import { validate } from '../validators';
import Field from '../components/Field';

export default function AddUser() {
  const nav = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', address: '', password: '', role: 'USER' });
  const [errors, setErrors] = useState({});
  const [error, setError] = useState('');

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    const found = validate(form, { name: 'name', email: 'email', address: 'address', password: 'password' });
    setErrors(found);
    if (Object.keys(found).length) return;
    try {
      await api.post('/admin/users', form);
      nav('/admin/users');
    } catch (err) {
      setError(errMsg(err));
    }
  };

  return (
    <form className="form-box" onSubmit={submit}>
      <h2>Add User</h2>
      {error && <p className="error">{error}</p>}
      <Field label="Name (20 to 60 characters)" name="name" value={form.name} onChange={change} error={errors.name} />
      <Field label="Email" name="email" value={form.email} onChange={change} error={errors.email} />
      <Field label="Address" name="address" value={form.address} onChange={change} error={errors.address} />
      <Field label="Password" name="password" type="password" value={form.password} onChange={change} error={errors.password} />
      <Field label="Role">
        <select name="role" value={form.role} onChange={change}>
          <option value="USER">Normal User</option>
          <option value="OWNER">Store Owner</option>
          <option value="ADMIN">Admin</option>
        </select>
      </Field>
      <button type="submit">Add User</button>
    </form>
  );
}