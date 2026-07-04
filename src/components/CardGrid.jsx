import { useState, useEffect } from 'react'
import './CardGrid.css'

// Game constants
const MAX_POKEMON_ID = 1000;
const CARDS_PER_LEVEL = 2;
const BASE_CARD_COUNT = 2;

function CardGrid({ mode, setStarted, setMode, setWon, level, setLevel, setTotalScore, totalScore }) {
  const [pokemonCards, setPokemonCards] = useState([]);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Calculate how many unique cards needed for this level
  const cardCount = level * CARDS_PER_LEVEL + BASE_CARD_COUNT;

  // Helper: Generate unique random Pokemon IDs for the current level
  function generateUniqueIds(count) {
    const ids = [];
    while (ids.length < count) {
      const randomId = Math.floor(Math.random() * MAX_POKEMON_ID) + 1;
      if (!ids.includes(randomId)) {
        ids.push(randomId);
      }
    }
    return ids;
  }

  // Fetch Pokemon data from API when level changes
  useEffect(() => {
    const cardIds = generateUniqueIds(cardCount);

    async function fetchPokemonData() {
      setLoading(true);
      try {
        const promises = cardIds.map(async (pokemonId) => {
          const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`);
          const data = await response.json();
          // Add 'visited' flag to track if card has been clicked
          return { ...data, visited: false };
        });
        const allPokemon = await Promise.all(promises);
        setPokemonCards(allPokemon);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch Pokemon:', err);
        setError('Failed to load Pokémon');
      } finally {
        setLoading(false);
      }
    }
    fetchPokemonData();
  }, [level]);

  // Helper: Reset all cards to unvisited state (level failed)
  function resetAllCards() {
    const reset = pokemonCards.map((pokemon) => ({
      ...pokemon,
      visited: false,
    }));
    setPokemonCards(reset);
  }

  // Helper: Mark a card as visited and shuffle the deck
  function markAndShuffle(id) {
    const updated = pokemonCards.map((pokemon) => {
      if (pokemon.id === id) {
        return { ...pokemon, visited: true };
      }
      return pokemon;
    });
    // Shuffle by sorting randomly
    const shuffled = updated.sort(() => Math.random() - 0.5);
    return shuffled;
  }

  // Helper: Check if player has won the current level
  function checkLevelComplete(currentScore) {
    if (currentScore === cardCount) {
      const newTotal = currentScore + totalScore;
      setTotalScore(newTotal);
      setLevel(level + 1);
      setWon(true);
    }
  }

  // Main game logic: Handle when player clicks a card
  function handleCardClick(id) {
    const clickedPokemon = pokemonCards.find((pokemon) => pokemon.id === id);

    if (!clickedPokemon) return;

    // If card was already clicked, level failed - reset
    if (clickedPokemon.visited === true) {
      setScore(0);
      resetAllCards();
      return;
    }

    // Valid click: increment score and mark card
    const newScore = score + 1;
    setScore(newScore);

    // Update best score if this is a new high score
    if (newScore > bestScore) {
      setBestScore(newScore);
    }

    // Update cards and shuffle
    const shuffled = markAndShuffle(id);
    setPokemonCards(shuffled);

    // Check if level is complete
    checkLevelComplete(newScore);
  }

  function renderPokemonCards() {
    return pokemonCards.map((pokemon, index) => (
      <img
        key={index}
        src={pokemon.sprites?.front_default}
        alt={pokemon.name}
        onClick={() => handleCardClick(pokemon.id)}
      />
    ));
  }

  function handleRestart() {
    setLevel(1);
    setStarted(false);
    setMode('Normal');
  }

  // Show loading state while fetching Pokemon
  if (loading) {
    return <h2 style={{ textAlign: 'center', marginTop: '50px' }}>Loading Pokémon...</h2>;
  }

  // Show error state if fetch failed
  if (error) {
    return <h2 style={{ textAlign: 'center', marginTop: '50px', color: 'red' }}>{error}</h2>;
  }

  return (
    <>
      <div className="score-board">
        <h3>Level: {level}</h3>
        <h3>Best Score: {bestScore}</h3>
        <h3>Score: {score}</h3>
      </div>
      <div className="card-grid">
        {renderPokemonCards()}
      </div>
      <button className="restart-button" onClick={handleRestart}>
        Restart Game
      </button>
    </>
  );
}

export default CardGrid;
