import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { errMsg } from '../api';
import { validate } from '../validators';
import Field from '../components/Field';

export default function Signup() {
  const { signup } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', address: '', password: '' });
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
      await signup(form);
      nav('/stores');
    } catch (err) {
      setError(errMsg(err));
    }
  };

  return (
    <form className="form-box" onSubmit={submit}>
      <h2>Sign Up</h2>
      {error && <p className="error">{error}</p>}
      <Field label="Name (20 to 60 characters)" name="name" value={form.name} onChange={change} error={errors.name} />
      <Field label="Email" name="email" value={form.email} onChange={change} error={errors.email} />
      <Field label="Address (max 400 characters)" name="address" value={form.address} onChange={change} error={errors.address} />
      <Field label="Password (8 to 16, one uppercase, one special)" name="password" type="password" value={form.password} onChange={change} error={errors.password} />
      <button type="submit">Sign Up</button>
      <p>Already registered? <Link to="/login">Login</Link></p>
    </form>
  );
}