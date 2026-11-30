import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth, homePath } from '../AuthContext';
import { errMsg } from '../api';
import Field from '../components/Field';

export default function Login() {
  const { user, login } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  if (user) return <Navigate to={homePath(user.role)} replace />;

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const u = await login(form.email, form.password);
      nav(homePath(u.role));
    } catch (err) {
      setError(errMsg(err));
    }
  };

  return (
    <form className="form-box" onSubmit={submit}>
      <h2>Login</h2>
      {error && <p className="error">{error}</p>}
      <Field label="Email" name="email" value={form.email} onChange={change} />
      <Field label="Password" name="password" type="password" value={form.password} onChange={change} />
      <button type="submit">Login</button>
      <p>New here? <Link to="/signup">Create an account</Link></p>
    </form>
  );
}