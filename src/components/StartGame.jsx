import './StartGame.css';

function StartGame({ setStarted, mode, setMode }) {
  return (
    <div className="screen-container">
      <div className="screen-content">
        <h3>🎮 How to Play</h3>
        <ol>
          <li>Click a Pokémon card to select it.</li>
          <li>After every correct selection, the cards will shuffle.</li>
          <li>Do not click the same Pokémon twice in the same level.</li>
          <li>Each unique Pokémon clicked increases your score.</li>
          <li>
            Click all Pokémon in the current level without repeating any to
            clear the level.
          </li>
          <li>
            Completing a level unlocks the next level with more Pokémon cards
            and a greater challenge.
          </li>
          <li>
            If you click a Pokémon you've already selected, the level is failed
            and must be restarted.
          </li>
        </ol>

        <h4>
          🏆 Goal: Reach the highest level and become a Pokémon Memory Master!
        </h4>

        <button className="start-button" onClick={() => setStarted(true)}>
          START GAME
        </button>
      </div>
    </div>
  );
}

export default StartGame;
