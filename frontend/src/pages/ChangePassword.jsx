import { useState } from 'react';
import api, { errMsg } from '../api';
import { validate } from '../validators';
import Field from '../components/Field';

export default function ChangePassword() {
  const [form, setForm] = useState({ oldPassword: '', newPassword: '' });
  const [errors, setErrors] = useState({});
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    const found = validate(form, { newPassword: 'password' });
    setErrors(found);
    if (Object.keys(found).length) return;
    try {
      await api.put('/auth/password', form);
      setSuccess('Password updated');
      setForm({ oldPassword: '', newPassword: '' });
    } catch (err) {
      setError(errMsg(err));
    }
  };

  return (
    <form className="form-box" onSubmit={submit}>
      <h2>Change Password</h2>
      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}
      <Field label="Old password" name="oldPassword" type="password" value={form.oldPassword} onChange={change} />
      <Field label="New password" name="newPassword" type="password" value={form.newPassword} onChange={change} error={errors.newPassword} />
      <button type="submit">Update Password</button>
    </form>
  );
}