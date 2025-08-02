import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const [intern, setIntern] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:8080/api/intern') // Change later to match backend
      .then(res => res.json())
      .then(data => setIntern(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">
        <h1 className="text-2xl font-bold mb-4">Welcome, {intern.name}</h1>
        <p><strong>Referral Code:</strong> {intern.referralCode}</p>
        <p><strong>Total Donations:</strong> ₹{intern.donations}</p>

        <div className="mt-6">
          <h2 className="font-semibold text-lg mb-2">🏅 Rewards</h2>
          <ul className="list-disc list-inside">
            <li>🎁 Welcome Kit</li>
            <li>🏆 Bronze Badge (₹500+)</li>
            <li>🥇 Gold Badge (₹5000+)</li>
          </ul>
        </div>

        <button
          onClick={() => navigate('/leaderboard')}
          className="mt-6 w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          Go to Leaderboard
        </button>
      </div>
    </div>
  );
}
