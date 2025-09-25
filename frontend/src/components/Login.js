import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [name, setName] = useState('');
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();
    if (!name.trim()) return;
    await fetch('http://localhost:5001/api/login', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name })
    });
    navigate('/vote');
  }

  return (
    <div className="box" style={{ textAlign: 'center' }}>
      <h2>Welcome 👋</h2>
      <p style={{ marginBottom: 20, color: '#555' }}>
        Enter your name to start voting in real time
      </p>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Enter your name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br />
        <button type="submit" className="btn" style={{ marginTop: 12 }}>
          Join & Vote 🚀
        </button>
      </form>
    </div>
  );
}
