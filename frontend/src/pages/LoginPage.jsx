import React, { useState, useContext } from 'react';
import { loginUser } from "../api/authservice.js";
import { useNavigate } from "react-router-dom";
import { AuthContext } from '../pages/AuthContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setErr("Please fill all fields.");
      return;
    }
    try {
      const res = await loginUser({ email, password });
      login(res.data.user, res.data.token); // <-- Use context login
      setErr('');
      navigate('/', { replace: true });
    } catch (error) {
      setErr(error.response?.data?.error || "Login failed");
    }
  };

  return (
    <div className="flex flex-col items-center mt-20">
      <form className="bg-white shadow-lg rounded px-8 pt-6 pb-8 mb-4 w-80" onSubmit={handleLogin}>
        <h2 className="text-2xl font-bold mb-6 text-blue-700">Login</h2>
        <input className="border p-2 mb-4 w-full rounded" type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input className="border p-2 mb-4 w-full rounded" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
        {err && <div className="mb-4 text-red-500">{err}</div>}
        <button type="submit" className="bg-blue-700 text-white rounded p-2 w-full font-semibold">Login</button>
        <p className="mt-4 text-sm text-gray-600">Don't have an account? <a href="/register" className="text-blue-700 font-semibold">Register</a></p>
      </form>
    </div>
  );
}
