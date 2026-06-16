function PlayerCard({ player, onAdd }) {
  return (
    <div className="card">
      <img
        src={player.strCutout || player.strThumb}
        alt={player.strPlayer}
        width="120"
      />

      <h3>{player.strPlayer}</h3>

      <p>პოზიცია: {player.strPosition}</p>
      <p>ქვეყანა: {player.strNationality}</p>
      <p>დაბადება: {player.dateBorn}</p>
      
      <button onClick={() => onAdd(player)}>
        ფავორიტებში დამატება
      </button>
    </div>
  );
}

export default PlayerCard;