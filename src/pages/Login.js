import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Intern Portal Login</h2>
        <input className="w-full p-2 mb-4 border rounded" placeholder="Email" />
        <input className="w-full p-2 mb-4 border rounded" placeholder="Password" type="password" />
        <button
          onClick={() => navigate('/dashboard')}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Login
        </button>
      </div>
    </div>
  );
}
