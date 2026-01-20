import { useState } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [form, setForm] = useState({ name:'', email:'', password:'' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/register', form);
      navigate('/login');
    } catch {
      alert('Registration failed');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-sm mx-auto mt-20 space-y-4">
        <h1 className="text-2xl font-semibold text-center mb-6">
            Create Account
        </h1>
      <input className="w-full border-b border-gray-500 p-2 outline-none" placeholder="Name" type='name' required
        onChange={e => setForm({ ...form, name: e.target.value })} />
      <input className="w-full border-b border-gray-500 p-2 outline-none" placeholder="Email" type='email' required
        onChange={e => setForm({ ...form, email: e.target.value })} />
      <input className="w-full border-b border-gray-500 p-2 outline-none" placeholder="Password" type="password" required
        onChange={e => setForm({ ...form, password: e.target.value })} />
      <button className="w-full border border-gray-300 bg-gray-900 hover:border-gray-500 text-white py-2 rounded-md">
        Register
      </button>
    </form>
  );
};

export default Register;
