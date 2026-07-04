import { useState } from 'react';
import CardGrid from './components/CardGrid';
import StartGame from './components/StartGame';
import ScoreCard from './components/ScoreCard';

function App() {
  // Game state
  const [started, setStarted] = useState(false);
  const [won, setWon] = useState(false);
  const [level, setLevel] = useState(1);
  const [totalScore, setTotalScore] = useState(0);

  // Unused props kept for compatibility
  const [mode] = useState('Normal');

  // Show results screen if level is complete
  if (won) {
    return (
      <ScoreCard
        setStarted={setStarted}
        setWon={setWon}
        level={level}
        totalScore={totalScore}
      />
    );
  }

  // Show game board if game has started
  if (started) {
    return (
      <CardGrid
        mode={mode}
        setStarted={setStarted}
        setMode={() => {}}
        setWon={setWon}
        level={level}
        setLevel={setLevel}
        setTotalScore={setTotalScore}
        totalScore={totalScore}
      />
    );
  }

  // Show start screen by default
  return (
    <StartGame
      setStarted={setStarted}
      mode={mode}
      setMode={() => {}}
    />
  );
}

export default App;
