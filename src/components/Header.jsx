import React from "react";

const Header = () => (
  <div style={{
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: "40px 30px",
    textAlign: "center"
  }}>
    <h1 style={{
      fontSize: "3rem",
      fontWeight: "800",
      color: "white",
      margin: "0 0 10px 0"
    }}>
      ⚙️ CPU Scheduler Simulator
    </h1>
    <p style={{ fontSize: "1.2rem", color: "rgba(255,255,255,0.95)" }}>
      Visualize & Compare Classical CPU Scheduling Algorithms
    </p>
  </div>
);

export default Header;