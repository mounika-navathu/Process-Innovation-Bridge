import React, { useState } from "react";
import "./../styles.css";

export default function ProblemInput({ onSubmit, initial = "" }) {
  const [text, setText] = useState(initial);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e?.preventDefault();
    if (!text.trim()) return;
    setLoading(true);
    try {
      await onSubmit(text);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="problem-input" onSubmit={handleSubmit}>
      <label className="label">Describe your process problem in plain language</label>
      <textarea
        className="textarea"
        placeholder="e.g. My chemical mixing step takes 2 hours, has 8% defects and high energy cost..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={6}
      />
      <div className="row">
        <button type="submit" className="btn" disabled={loading}>
          {loading ? "Analyzing…" : "Analyze & Recommend"}
        </button>
        <button
          type="button"
          className="btn-outline"
          onClick={() => { setText(""); }}
        >
          Clear
        </button>
      </div>
    </form>
  );
}
