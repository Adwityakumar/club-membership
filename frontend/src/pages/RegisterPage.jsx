import React, { useState } from 'react';
import { registerUser } from '../api/authservice.js';
import { useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('student');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!name || !email || !password || !role) {
      setErr("Please fill all fields.");
      return;
    }
    try {
      const res = await registerUser({ name, email, password, role });
      if (res.data.success) {
        setErr('');
        navigate('/login', { replace: true }); // Redirect to login after registration
        alert('Registration successful (demo)');
      } else {
        setErr(res.data.error || "Error registering");
      }
    } catch (error) {
      setErr(error.response?.data?.error || "Error registering");
    }
  };

  return (
    <div className="flex flex-col items-center mt-20">
      <form className="bg-white shadow-lg rounded px-8 pt-6 pb-8 mb-4 w-80" onSubmit={handleRegister}>
        <h2 className="text-2xl font-bold mb-6 text-blue-700">Register</h2>
        <input
          className="border p-2 mb-4 w-full rounded"
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          className="border p-2 mb-4 w-full rounded"
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <select
          className="border p-2 mb-4 w-full rounded"
          value={role}
          onChange={e => setRole(e.target.value)}
        >
          <option value="student">Student</option>
          
        </select>
        <input
          className="border p-2 mb-4 w-full rounded"
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        {err && <div className="mb-4 text-red-500">{err}</div>}
        <button type="submit" className="bg-blue-700 text-white rounded p-2 w-full font-semibold">Register</button>

        <p className="mt-4 text-sm text-gray-600">Already have an account? <a href="/login" className="text-blue-700 font-semibold">Login</a></p>
      </form>
    </div>
  );
}

