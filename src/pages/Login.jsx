import { useState, useContext } from 'react';
import api from '../api/axios';
import { AuthContext } from '../auth/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', { email, password });
      login(res.data.access_token);
      navigate('/dashboard');
    } catch {
      alert('Invalid credentials');
    }
  };

  return (
    <div className="max-w-sm mx-auto mt-20 space-y-4 bg-[#E8E8E8]">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm space-y-5"
      >
        <h1 className="text-2xl font-semibold text-center">
          Login
        </h1>

        <input
          className="w-full bg-transparent border-b border-gray-500 p-2 outline-none focus:border-black"
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          className="w-full bg-transparent border-b border-gray-500 p-2 outline-none focus:border-black"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          className="w-full border border-gray-300 bg-gray-900 text-white py-2 rounded-md hover:border-gray-500"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;

