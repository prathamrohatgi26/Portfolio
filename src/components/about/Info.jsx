import React from "react";

// The three stats, set as lines of code. The visible text is decorative;
// the list below it gives screen readers the same facts in plain words.
const STATS = [
  { name: "growth", value: "3+ years", label: "3+ years growing" },
  { name: "projects", value: "20+", label: "20+ projects completed" },
  { name: "learning", value: "always", label: "Always learning" },
];

const Info = () => {
  return (
    <div className="about__info">
      <pre className="code code--block" aria-hidden="true">
        {STATS.map((s, i) => (
          <span className="code__line" key={s.name}>
            <span className="code__ln">{i + 1}</span>
            <span className="code__keyword">const</span>{" "}
            <span className="code__var">{s.name.padEnd(8, "\u00a0")}</span>{" "}
            <span className="code__punct">=</span>{" "}
            <span className="code__string">&quot;{s.value}&quot;</span>
            <span className="code__punct">;</span>
          </span>
        ))}
      </pre>
      <ul className="sr-only">
        {STATS.map((s) => (
          <li key={s.name}>{s.label}</li>
        ))}
      </ul>
    </div>
  );
};

export default Info;
