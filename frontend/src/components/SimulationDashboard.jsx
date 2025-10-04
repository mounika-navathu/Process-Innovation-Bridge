import React, { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";
import "./../styles.css";

/*
  Expects:
   - runSimulation(problem, params) returns { scenarios: [{ id, name, efficiency, cost, errorRate, details}], bestSolutions: [...] }
*/

export default function SimulationDashboard({ problem, onRunSimulation, lastResult }) {
  const [params, setParams] = useState({ runs: 1, variationPct: 10 });
  const [running, setRunning] = useState(false);

  async function handleRun() {
    setRunning(true);
    try {
      await onRunSimulation(params);
    } finally {
      setRunning(false);
    }
  }

  const scenarios = lastResult?.scenarios || [];

  // transform for chart: each scenario -> { name, Efficiency, Cost, Error }
  const chartData = scenarios.map((s) => ({
    name: s.name || s.id,
    Efficiency: Math.round((s.efficiency ?? 0) * 100) / 100,
    Cost: Math.round((s.cost ?? 0) * 100) / 100,
    Error: Math.round((s.errorRate ?? 0) * 1000) / 1000,
  }));

  return (
    <div className="sim-dashboard">
      <h2>Digital-twin Simulation</h2>
      <div className="card">
        <label className="label">Scenario parameters</label>
        <div className="row">
          <div className="field">
            <div className="small-label">Number of stochastic runs</div>
            <input type="number" min={1} value={params.runs}
              onChange={(e) => setParams({ ...params, runs: Number(e.target.value) })} />
          </div>
          <div className="field">
            <div className="small-label">Variation (%)</div>
            <input type="number" min={0} max={100} value={params.variationPct}
              onChange={(e) => setParams({ ...params, variationPct: Number(e.target.value) })} />
          </div>
          <div className="field actions">
            <button className="btn" onClick={handleRun} disabled={running}>
              {running ? "Simulating…" : "Run Simulation"}
            </button>
          </div>
        </div>
      </div>

      <div className="card mt">
        <h3>Predicted outcomes</h3>
        {scenarios.length === 0 ? (
          <p className="muted">No simulation results yet.</p>
        ) : (
          <>
            <div style={{ width: "100%", height: 300 }}>
              <ResponsiveContainer>
                <BarChart data={chartData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="Efficiency" stackId="a" />
                  <Bar dataKey="Cost" stackId="a" />
                  <Bar dataKey="Error" stackId="a" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <table className="table mt">
              <thead>
                <tr>
                  <th>Scenario</th>
                  <th>Efficiency</th>
                  <th>Cost</th>
                  <th>Error rate</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                {scenarios.map((s) => (
                  <tr key={s.id}>
                    <td>{s.name || s.id}</td>
                    <td>{(s.efficiency ?? "-").toFixed(3)}</td>
                    <td>{(s.cost ?? "-").toFixed(2)}</td>
                    <td>{((s.errorRate ?? 0) * 100).toFixed(2)}%</td>
                    <td className="muted small">{s.summary || s.details || ""}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  );
}
