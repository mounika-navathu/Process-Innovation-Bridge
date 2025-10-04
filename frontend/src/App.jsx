import React, { useState } from "react";
import ProblemInput from "./components/ProblemInput";
import SuggestedExperts from "./components/SuggestedExperts";
import SimulationDashboard from "./components/SimulationDashboard";
import * as API from "./api/api";
import "./styles.css";

export default function App() {
  const [problem, setProblem] = useState("");
  const [experts, setExperts] = useState([]);
  const [selectedExpert, setSelectedExpert] = useState(null);
  const [simResult, setSimResult] = useState(null);
  const [error, setError] = useState("");

  async function handleAnalyze(text) {
    setError("");
    setProblem(text);
    try {
      // get experts
      const data = await API.fetchExperts(text, 6);
      // expected shape: { experts: [...] } or [...] — handle both
      const expertList = Array.isArray(data) ? data : data.experts || [];
      setExperts(expertList);
      // optionally run a quick simulation summary
      const quick = await API.runSimulation(text, { runs: 10, variationPct: 10 });
      setSimResult(quick);
    } catch (err) {
      console.error(err);
      setError(err?.response?.data?.message || err.message || "Failed to analyze");
    }
  }

  async function handleRunSimulation(params) {
    setError("");
    try {
      const result = await API.runSimulation(problem, params);
      setSimResult(result);
      return result;
    } catch (err) {
      console.error(err);
      setError(err?.response?.data?.message || err.message || "Simulation failed");
      return null;
    }
  }

  function handleSelectExpert(ex) {
    setSelectedExpert(ex);
    // Could open a modal or navigate — for now, show a small detail card
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <h1 className="brand">MicroIndustry AI</h1>
        <p className="muted">Digital-twin simulation + expert recommendation</p>
        <div className="side-card">
          <h3>Quick tips</h3>
          <ul>
            <li>Describe the process step clearly and include metrics (time, defects, cost).</li>
            <li>Ask “what-if” questions e.g. “what if we increase temperature by 5°C?”.</li>
          </ul>
        </div>
      </aside>

      <main className="main">
        <div className="top">
          <h2>Process problem analyzer</h2>
          <p className="muted">Get ranked experts and simulate solutions from plain language.</p>
        </div>

        <ProblemInput onSubmit={handleAnalyze} initial={problem} />

        {error && <div className="alert">{error}</div>}

        <div className="grid">
          <div className="column">
            <SuggestedExperts experts={experts} onSelectExpert={handleSelectExpert} />
          </div>

          <div className="column">
            <SimulationDashboard
              problem={problem}
              onRunSimulation={handleRunSimulation}
              lastResult={simResult}
            />
            {selectedExpert && (
              <div className="card mt">
                <h3>Selected expert</h3>
                <div className="expert-inline">
                  <div>
                    <div className="expert-name">{selectedExpert.name}</div>
                    <div className="muted small">{selectedExpert.title}</div>
                  </div>
                  <div className="actions">
                    <button className="btn">Request Consultation</button>
                    <a className="ghost" href={selectedExpert.profileUrl || "#"}>Open Profile</a>
                  </div>
                </div>
                <p className="muted">{selectedExpert.profileSnippet}</p>
              </div>
            )}
          </div>
        </div>

        <footer className="footer muted">© {new Date().getFullYear()} MicroIndustry AI — built for labs & small industry</footer>
      </main>
    </div>
  );
}
