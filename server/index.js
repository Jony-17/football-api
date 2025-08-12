const express = require("express");
const axios = require("axios");
const cors = require("cors");
const cron = require("node-cron");

const app = express();
app.use(cors());

const PORT = 4000;
const API_KEY = "1885049e028201cc071badb886ae221c";

let cachedTransfers = null;
let cachedCountries = null;
let cachedLeagues = null;
let cachedTeams = null;

// Function to obtain transfers
async function fetchTransfers() {
  try {
    const res = await axios.get(
      "https://v3.football.api-sports.io/transfers?team=33",
      {
        headers: {
          "x-rapidapi-host": "v3.football.api-sports.io",
          "x-apisports-key": API_KEY,
        },
      }
    );
    const allTransfers = res.data.response;

    const filtered = allTransfers
      .map((item) => {
        // filtrar dentro do array de transferências do jogador
        item.transfers = item.transfers.filter((t) => {
          const year = new Date(t.date).getFullYear();
          return year === 2025;
        });
        return item;
      })
      .filter((item) => item.transfers.length > 0); // excluir jogadores sem transferências recentes

    return filtered;
  } catch (error) {
    console.error("Error searching transfers:", error.message);
    return null;
  }
}

// Function to obtain all the countries in the world
async function fetchCountries() {
  try {
    const res = await axios.get("https://v3.football.api-sports.io/countries", {
      headers: {
        "x-rapidapi-host": "v3.football.api-sports.io",
        "x-apisports-key": API_KEY,
      },
    });

    return res.data.response;
  } catch (error) {
    console.error("Error searching countries:", error.message);
    return null;
  }
}

// Function to obtain all the leagues of each country
async function fetchLeagues() {
  try {
    const res = await axios.get("https://v3.football.api-sports.io/leagues", {
      headers: {
        "x-rapidapi-host": "v3.football.api-sports.io",
        "x-apisports-key": API_KEY,
      },
    });

    return res.data.response;
  } catch (error) {
    console.error("Error searching the leagues:", error.message);
    return null;
  }
}

// Function to obtain all the leagues of each country
async function fetchTeams(leagueId, seasonYear) {
  try {
    const res = await axios.get(
      `https://v3.football.api-sports.io/teams?league=${leagueId}&season=${seasonYear}`,
      {
        headers: {
          "x-rapidapi-host": "v3.football.api-sports.io",
          "x-apisports-key": API_KEY,
        },
      }
    );

    return res.data.response;
  } catch (error) {
    console.error("Error searching the teams:", error.message);
    return null;
  }
}

// Function to obtain all the players of each team
async function fetchPlayers(teamId) {
  try {
    const res = await axios.get(
      `https://v3.football.api-sports.io/players/squads?team=${teamId}`,
      {
        headers: {
          "x-rapidapi-host": "v3.football.api-sports.io",
          "x-apisports-key": API_KEY,
        },
      }
    );

    return res.data.response;
  } catch (error) {
    console.error("Error searching the player:", error.message);
    return null;
  }
}

// Get route to obtain transfers. Retorna all data into frontend
app.get("/api/transfers", async (req, res) => {
  if (!cachedTransfers) {
    cachedTransfers = await fetchTransfers();
  }
  res.json(cachedTransfers || []);
});

// Get route to obtain countries. Retorna all data into frontend
app.get("/api/countries", async (req, res) => {
  if (!cachedCountries) {
    cachedCountries = await fetchCountries();
  }
  res.json(cachedCountries || []);
});

// Get route to obtain leagues from each country. Retorna all data into frontend
app.get("/api/leagues", async (req, res) => {
  if (!cachedLeagues) {
    cachedLeagues = await fetchLeagues();
  }
  res.json(cachedLeagues || []);
});

// Get route to obtain teams from each league. Retorna all data into frontend
app.get("/api/teams", async (req, res) => {
  const leagueId = req.query.league;
  const seasonYear = req.query.epoca_id;

  console.log("leagueId:", leagueId);
  console.log("seasonYear:", seasonYear);

  const teams = await fetchTeams(leagueId, seasonYear);

  res.json(teams || []);
});

// Get route to obtain players of a certain squad
app.get("/api/players/squads", async (req, res) => {
  const teamId = req.query.team;

  console.log("teamId:", teamId);

  const players = await fetchPlayers(teamId);

  res.json(players || []);
});

app.listen(PORT, () => {
  console.log(`API is running at port ${PORT}`);
});
