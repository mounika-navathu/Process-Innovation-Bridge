import React from "react";
import "./../styles.css";

export default function ExpertCard({ expert, onSelect }) {
  // expert = { id, name, title, rating, years, tags:[], score, profileSnippet }
  return (
    <div className="expert-card">
      <div className="expert-header">
        <div>
          <h3 className="expert-name">{expert.name}</h3>
          <div className="expert-title">{expert.title || "Process Specialist"}</div>
        </div>
        <div className="expert-score">
          <div className="score-badge">{(expert.score ?? expert.rating ?? 0).toFixed(1)}</div>
          <div className="years">{expert.years ? `${expert.years}y` : ""}</div>
        </div>
      </div>
      <p className="expert-snippet">{expert.profileSnippet || "Experienced in process optimization, digital twins and ML-driven improvement."}</p>
      <div className="tag-row">
        {(expert.tags || []).slice(0, 5).map((t) => (
          <span key={t} className="tag">{t}</span>
        ))}
      </div>
      <div className="expert-actions">
        <button className="btn" onClick={() => onSelect(expert)}>Consult</button>
        <a className="ghost" href={expert.profileUrl || "#"} target="_blank" rel="noreferrer">Profile</a>
      </div>
    </div>
  );
}
