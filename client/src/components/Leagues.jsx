import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function League() {
  const { countryName } = useParams();
  const [league, setLeague] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/api/leagues")
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter(
          (item) =>
            item.country.name.toLowerCase() === countryName.toLowerCase()
        );
        setLeague(filtered);
      });
  }, [countryName]);

  return (
    <div className="min-h-screen bg-[#101010] p-6">
      <h1 className="text-3xl text-white font-bold mb-6">
        Leagues from {countryName}
      </h1>
      <div className="grid grid-cols-4 gap-4">
        {league.map((item, idx) => {
          const year =
            item.seasons?.find((s) => s.year === 2023)?.year ?? "unknown";
          return (
            <a
              key={idx}
              onClick={() =>
                sessionStorage.setItem("leagueName", item.league.name)
              }
              className="flex items-center gap-[10px] justify-center cursor-pointer bg-white p-4 rounded-xl shadow"
              href={`/league/teams/${item.league.id}?epoca_id=${year}`}
            >
              <p className="text-lg text-black font-semibold">
                {item.league.name}
              </p>
              <img
                src={item.league.logo}
                alt={item.league.name}
                className="inline-block w-6 h-6 mr-1 object-contain"
              />
            </a>
          );
        })}
      </div>
    </div>
  );
}

export default League;
