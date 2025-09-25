import React, { useEffect, useState, useRef } from 'react';
import { io } from 'socket.io-client';

export default function Results() {
  const [results, setResults] = useState({});
  const [useRealtime, setUseRealtime] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const socketRef = useRef(null);
  const intervalRef = useRef(null);

  const fetchResults = async () => {
    try {
      const res = await fetch('http://localhost:5001/api/results', { credentials: 'include' });
      if (!res.ok) throw new Error('Failed to fetch results');
      const data = await res.json();
      setResults(data.results || {});
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    fetchResults();

    if (useRealtime) {
      socketRef.current = io('http://localhost:5001', { withCredentials: true });

      socketRef.current.on('results', (res) => {
        setResults(res || {});
      });

      socketRef.current.on('connect_error', (err) => {
        console.warn('Socket connect error:', err);
      });
    } else {
      intervalRef.current = setInterval(() => {
        fetchResults();
      }, 5000);
    }

    return () => {
      if (socketRef.current) {
        socketRef.current.off('results');
        socketRef.current.disconnect();
        socketRef.current = null;
      }
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [useRealtime]);

  const counts = Object.values(results);
  const max = counts.length > 0 ? Math.max(...counts, 1) : 1;

  return (
    <div className="box">
      <h2>Results</h2>

      <label style={{ display: 'block', marginBottom: 12 }}>
        <input
          type="checkbox"
          checked={useRealtime}
          onChange={(e) => setUseRealtime(e.target.checked)}
          style={{ marginRight: 8 }}
        />
        Use real-time updates
      </label>

      {loading && (
        <div className="center" style={{ padding: 16 }}>
          <div className="spinner" />
        </div>
      )}

      {error && <div className="error">Error: {error}</div>}

      <div className="chart" style={{ marginTop: 12 }}>
        {Object.entries(results).length === 0 && !loading ? (
          <div>No votes yet</div>
        ) : (
          Object.entries(results).map(([opt, count]) => {
            const widthPct = Math.round((count / max) * 100);
            return (
              <div key={opt} className="bar-row">
                <div className="label">{opt}</div>
                <div className="bar-bg">
                  <div
                    className="bar-fill"
                    style={{ width: `${widthPct}%` }}
                    title={`${count} votes (${widthPct}%)`}
                  >
                    {/* show count inside the bar, but when bar is too narrow show it to the right */}
                    {widthPct > 12 ? `${count}` : <span style={{ position: 'relative', left: 8, color: '#0b1220', fontWeight: 700 }}>{count}</span>}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      <div style={{ marginTop: 16 }}>
        <a href="/vote" className="btn ghost">Back to Vote</a>
      </div>
    </div>
  );
}
