import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function Players() {
  const { idTeam } = useParams();
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:4000/api/players/squads?team=${idTeam}`)
      .then((res) => res.json())
      .then((data) => setPlayers(data));
  }, [idTeam]);

  const allPlayers = players.flatMap((item) => item.players);

  return (
    <div className="min-h-screen bg-[#101010] p-6">
      <h1 className="text-3xl text-white font-bold mb-6">Players</h1>
      <div className="grid grid-cols-4 gap-4">
        {allPlayers.map((player, idx) => (
          <a
            key={idx}
            className="flex items-center gap-[10px] justify-center cursor-pointer bg-white p-4 rounded-xl shadow"
            // href={`/league/${item.name}`}
          >
            <img
              src={player.photo}
              alt={player.name}
              className="inline-block w-10 h-10 mr-1 object-contain"
            />
            <p className="text-lg text-black font-semibold">{player.name}</p>{" "}
            <p className="text-xs text-black font-semibold">
              {player.position}
            </p>
            <p className="text-xs text-black font-semibold">{player.age}</p>
          </a>
        ))}
      </div>
    </div>
  );
}

export default Players;
