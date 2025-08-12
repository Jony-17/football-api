import { BrowserRouter, Routes, Route } from "react-router-dom";

import Countries from "./components/Countries";
import Leagues from "./components/Leagues";
import Teams from "./components/Teams";
import Players from "./components/Players";

function App() {
  return (
    <div className="min-h-full font-Raleway">
      <BrowserRouter>
        <Routes>
          {/* <Route path="/" element={<Home />} /> */}
          <Route path="/" element={<Countries />} />
          <Route path="/league/:countryName" element={<Leagues />} />
          <Route path="/league/teams/:idLeague" element={<Teams />} />
          <Route path="/:idTeam" element={<Players />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
