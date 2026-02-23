import React from "react";

const MetricCard = ({ title, value, unit, color, icon }) => (
  <div style={{ background: "white", padding: "20px", borderRadius: "12px", border: `2px solid ${color}` }}>
    <div style={{ fontSize: "1.8rem" }}>{icon}</div>
    <div style={{ fontSize: "0.9rem", color: "#7f8c8d" }}>{title}</div>
    <div style={{ fontSize: "2rem", fontWeight: "800", color }}>
      {value || "—"} {value && unit}
    </div>
  </div>
);

export default MetricCard;