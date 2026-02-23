import React from "react";

const AlgorithmSelector = ({ algorithms, algorithm, setAlgorithm, setIsPreemptive }) => (
  <div style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "15px",
    marginBottom: "25px"
  }}>
    {algorithms.map(algo => (
      <div
        key={algo.value}
        onClick={() => { setAlgorithm(algo.value); setIsPreemptive(false); }}
        style={{
          padding: "20px",
          borderRadius: "16px",
          border: algorithm === algo.value ? "3px solid #667eea" : "2px solid #e0e0e0",
          background: algorithm === algo.value ? "#f0f4ff" : "white",
          cursor: "pointer"
        }}
      >
        <div style={{ fontSize: "2rem" }}>{algo.icon}</div>
        <div style={{ fontWeight: "700" }}>{algo.label}</div>
        <div style={{ fontSize: "0.9rem", color: "#7f8c8d" }}>{algo.description}</div>
      </div>
    ))}
  </div>
);

export default AlgorithmSelector;