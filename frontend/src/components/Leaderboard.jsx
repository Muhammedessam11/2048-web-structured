import React, { useEffect, useState } from 'react';

export default function Leaderboard() {
  const [scores, setScores] = useState([]);

  useEffect(() => {
    fetch('http://localhost:4000/api/leaderboard')
      .then(res => res.json())
      .then(data => setScores(data))
      .catch(() => setScores([]));
  }, []);

  return (
    <div style={{marginTop:'2rem'}}>
      <h2>Leaderboard</h2>
      <ul>
        {scores.map((s, i) => (
          <li key={i}>{s.player}: {s.score}</li>
        ))}
      </ul>
    </div>
  );
}