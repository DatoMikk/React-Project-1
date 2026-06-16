import { useEffect, useState } from "react";
import { fetchPlayers } from "./PlayersApi";
import PlayerCard from "./components/PlayerCard";

function App() {
  const [players, setPlayers] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const getData = async () => {
      const data = await fetchPlayers();
      setPlayers(data);
    };

    getData();
  }, []);

  const addToFavorites = (player) => {
    const exist = favorites.some(
      (p) => p.idPlayer === player.idPlayer
    );

    if (!exist) {
      setFavorites([...favorites, player]);
    }
  };

  const removeFromFavorites = (id) => {
    setFavorites(
      favorites.filter(
        (player) => player.idPlayer !== id
      )
    );
  };

  const filteredPlayers = players.filter(
    (player) =>
      player.strPlayer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>საქართველოს ნაკრები</h1>

      <input
        className="search-input"
        type="text"
        placeholder="მოძებნე მოთამაშე..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <div className="players-grid">
        {filteredPlayers.map((player) => (
          <PlayerCard
            key={player.idPlayer}
            player={player}
            onAdd={addToFavorites}
          />
        ))}
      </div>

      <h2>ფავორიტები</h2>

      {favorites.map((player) => (
        <div
          className="favorite-item"
          key={player.idPlayer}
        >
          <span>{player.strPlayer}</span>
          <br />
          <span className="spanColor"> Position: {player.strPosition}</span>

          <button onClick={() => removeFromFavorites(player.idPlayer)}>წაშლა</button>
        </div>
      ))}
      
      <button onClick={() => setFavorites([])}>ფავორიტების გასუფთავება</button>
    </div>
  );
}

export default App;