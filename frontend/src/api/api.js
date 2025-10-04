// simple API wrapper using axios
import axios from "axios";

const BASE = process.env.REACT_APP_API_URL || ""; // e.g. http://localhost:5000

const client = axios.create({
  baseURL: BASE,
  timeout: 30000,
});

export async function fetchExperts(problem, topK = 5) {
  // expectation: backend returns { experts: [...] }
  const res = await client.post("/api/experts", { problem, topK });
  return res.data;
}

export async function submitProblem(problem) {
  // convenience wrapper if you want to send problem for processing
  const res = await client.post("/api/problem", { problem });
  return res.data;
}

export async function runSimulation(problem, scenarioParams = {}) {
  // expectation: backend returns { scenarios: [...], bestSolutions: [...] }
  const res = await client.post("/api/simulate", { problem, scenarioParams });
  return res.data;
}

export default { fetchExperts, submitProblem, runSimulation };
