import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function Teams() {
  const { idLeague } = useParams();
  const [team, setTeam] = useState([]);

  const queryParams = new URLSearchParams(location.search);
  const year = queryParams.get("epoca_id");

  const leagueName = sessionStorage.getItem("leagueName") || "Unknown League";

  useEffect(() => {
    fetch(`http://localhost:4000/api/teams?league=${idLeague}&epoca_id=${year}`)
      .then((res) => res.json())
      .then((data) => setTeam(data));
  }, [idLeague, year]);

  return (
    <div className="min-h-screen bg-[#101010] p-6">
      <h1 className="text-3xl text-white font-bold mb-6">
        {leagueName} - Season {year}
      </h1>
      <div className="grid grid-cols-4 gap-4">
        {team.map((item, idx) => (
          <a
            key={idx}
            className="flex items-center gap-[10px] justify-center cursor-pointer bg-white p-4 rounded-xl shadow"
            href={`/${item.team.id}`}
          >
            <p className="text-lg text-black font-semibold">{item.team.name}</p>
            <img
              src={item.team.logo}
              alt={item.team.name}
              className="inline-block w-6 h-6 mr-1 object-contain"
            />
          </a>
        ))}
      </div>
    </div>
  );
}

export default Teams;
