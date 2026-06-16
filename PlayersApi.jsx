export const fetchPlayers = async () => {
  try {
    const res = await fetch(
      "https://www.thesportsdb.com/api/v1/json/123/lookup_all_players.php?id=140409"
    );

    const data = await res.json();

    return data.player;
  } catch (err) {
    console.log(err);
    return [];
  }
};