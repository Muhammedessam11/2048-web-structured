import React from 'react';
import Game from './components/Game';
import Leaderboard from './components/Leaderboard';

export default function App() {
  return (
    <div style={{display:'flex', flexDirection:'column', alignItems:'center', marginTop:'2rem'}}>
      <h1>2048 Game Clone</h1>
      <Game />
      <Leaderboard />
    </div>
  );
}