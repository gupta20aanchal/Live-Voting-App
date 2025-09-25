import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Vote from './components/Vote';
import Results from './components/Results';

export default function App() {
  return (
    <Router>
      {/* Header */}
      <div className="app-header">
        <div className="app-title">
          <div className="logo">V</div>
          <div>
            <div style={{ fontWeight: 700 }}>Voting App</div>
            <div style={{ fontSize: 12, color: '#56606e' }}>Simple real-time voting</div>
          </div>
        </div>
      </div>

      {/* Main container */}
      <div className="container">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/vote" element={<Vote />} />
          <Route path="/results" element={<Results />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      <div className="app-footer">Made with ❤️ • Demo voting app</div>
    </Router>
  );
}
