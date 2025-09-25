import React, { useEffect, useState, useRef } from 'react';
import { io } from 'socket.io-client';

export default function Vote() {
  const [options, setOptions] = useState([]);
  const [status, setStatus] = useState({ user: null, voted: false, vote: null });
  const [message, setMessage] = useState(null);
  const [results, setResults] = useState({});
  const socketRef = useRef(null);

  useEffect(() => {
    // load options and session
    fetch('/api/options', { credentials: 'include' }).then(r => r.json()).then(d => setOptions(d.options || []));
    fetch('/api/session', { credentials: 'include' }).then(r => r.json()).then(d => setStatus({ user: d.user, voted: d.voted, vote: d.vote }));

    // socket setup for live updates (note port 5001)
    socketRef.current = io('http://localhost:5001', { withCredentials: true });
    socketRef.current.on('results', (res) => setResults(res || {}));

    return () => {
      if (socketRef.current) socketRef.current.disconnect();
    };
  }, []);

  async function castVote(option) {
    setMessage(null);
    try {
      const res = await fetch('http://localhost:5001/api/vote', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ option })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Vote failed');
      setStatus(prev => ({ ...prev, voted: true, vote: option }));
      setResults(data.results || {});
      setMessage('Vote cast. Thank you!');
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <div className="box">
      <h2>Vote</h2>
      {status.user ? <p>Hi <strong>{status.user.name}</strong></p> : <p>Please login first.</p>}

      <div className="options" style={{ marginTop: 12 }}>
        {options.map(opt => (
          <button key={opt} className="btn" onClick={() => castVote(opt)} disabled={status.voted}>
            {opt}
          </button>
        ))}
      </div>

      {status.voted && <div className="message">You voted: <strong>{status.vote}</strong></div>}
      {message && <div className={message.toLowerCase().includes('thank') ? 'message' : 'error'} style={{ marginTop: 12 }}>{message}</div>}

      <hr style={{ margin: '18px 0', border: 'none', borderTop: '1px solid rgba(20,30,60,0.06)' }} />

      <h3 style={{ marginTop: 0 }}>Live tally</h3>
      <div className="chart" style={{ marginTop: 8 }}>
        {Object.keys(results).length === 0 ? <div>No votes yet</div> : (
          Object.entries(results).map(([k,v]) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0' }}>
              <div>{k}</div>
              <div>{v}</div>
            </div>
          ))
        )}
      </div>

      <div style={{ marginTop: 14 }}>
        <a href="/results" className="btn secondary">See Results</a>
      </div>
    </div>
  );
}
