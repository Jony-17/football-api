import { useEffect, useState } from "react";

function Countries() {
  const [transfers, setTransfers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/api/countries")
      .then((res) => res.json())
      .then((data) => setTransfers(data));
  }, []);

  return (
    <div className="min-h-screen bg-[#101010] p-6">
      <h1 className="text-3xl text-white font-bold mb-6">Countries</h1>
      <div className="grid grid-cols-4 gap-4">
        {transfers.map((item, idx) => (
          <a
            key={idx}
            className="flex items-center gap-[10px] justify-center cursor-pointer bg-white p-4 rounded-xl shadow"
            href={`/league/${item.name}`}
          >
            <p className="text-lg text-black font-semibold">{item.name}</p>
            <img
              src={item.flag}
              alt={item.name}
              className="inline-block w-4 h-4 mr-1 object-contain"
            />
          </a>
        ))}
      </div>
    </div>
  );
}

export default Countries;
