import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Leaderboard() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:8080/api/leaderboard') // Change later to match backend
      .then(res => res.json())
      .then(data => setData(data));
  }, []);

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">
        <h1 className="text-2xl font-bold mb-4">Leaderboard</h1>
        <ol className="list-decimal pl-6 space-y-1">
          {data.map((intern, index) => (
            <li key={index}>
              {intern.name} – ₹{intern.donations}
            </li>
          ))}
        </ol>
        <button
          onClick={() => navigate('/dashboard')}
          className="mt-6 w-full bg-gray-600 text-white py-2 rounded hover:bg-gray-700"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}
