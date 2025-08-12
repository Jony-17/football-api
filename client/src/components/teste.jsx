import { useEffect, useState } from "react";

function Countries() {
  const [transfers, setTransfers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/api/transfers")
      .then((res) => res.json())
      .then((data) => setTransfers(data));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl text-black font-bold mb-6">Football Transfersss</h1>
      <div className="grid gap-4">
        {transfers.map((item, idx) => (
          <div key={idx} className="bg-white p-4 rounded-xl shadow">
            <p className="text-lg text-black font-semibold">
              {item.player.name}
            </p>
            <p className="text-black">
              {item.transfers[0]?.teams?.out?.name || "Desconhecido"}{" "}
              <img
                src={item.transfers[0]?.teams?.out?.logo}
                alt={item.transfers[0]?.teams?.out?.name}
                className="inline-block w-4 h-4 mr-1 object-contain"
              />
              →{item.transfers[0]?.teams?.in?.name || "Desconhecido"}{" "}
              <img
                src={item.transfers[0]?.teams?.in?.logo}
                alt={item.transfers[0]?.teams?.in?.name}
                className="inline-block w-4 h-4 mr-1 object-contain"
              />{" "}
            </p>
            <p className="text-sm text-gray-500">
              Date: {item.transfers[0]?.date || "N/A"}
            </p>
            <p className="text-sm text-gray-500">
              Amount: {item.transfers[0]?.type || "N/A"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Countries;
