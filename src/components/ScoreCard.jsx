import './StartGame.css';

function ScoreCard({ setStarted, setWon, level, totalScore }) {
  const handleNextLevel = () => {
    setWon(false);
    setStarted(true);
  };

  return (
    <div className="screen-container">
      <div className="screen-content">
        <h1 className="lev">🏆 Level Complete!</h1>
        <h3>⭐ Total Score: {totalScore}</h3>
        <h3>Level {level} Unlocked!</h3>
        <button className="start-button" onClick={handleNextLevel}>
          NEXT LEVEL
        </button>
      </div>
    </div>
  );
}

export default ScoreCard;
