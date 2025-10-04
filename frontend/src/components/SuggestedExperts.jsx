import React from "react";
import ExpertCard from "./ExpertCard";
import "./../styles.css";

export default function SuggestedExperts({ experts = [], onSelectExpert }) {
  return (
    <div className="suggested">
      <h2>Top recommended experts</h2>
      {experts.length === 0 && <p className="muted">No experts recommended yet — run an analysis first.</p>}
      <div className="expert-list">
        {experts.map((ex) => (
          <ExpertCard key={ex.id || ex.name} expert={ex} onSelect={onSelectExpert} />
        ))}
      </div>
    </div>
  );
}
