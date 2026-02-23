import React from "react";
import { Zap, Clock, TrendingUp } from "lucide-react";

const OptionsPanel = ({ algoMeta, isPreemptive, setIsPreemptive, quantum, setQuantum, loadSampleData }) => (
  <div style={{ background: "white", padding: "25px", borderRadius: "16px", marginBottom: "25px" }}>
    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", alignItems: "center" }}>
      {algoMeta.preemptive && (
        <label style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <input type="checkbox" checked={isPreemptive} onChange={e => setIsPreemptive(e.target.checked)} />
          <Zap size={18} /> Preemptive Mode
        </label>
      )}
      {algoMeta.quantum && (
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <Clock size={18} /> Time Quantum:
          <input type="number" value={quantum} min={1} max={10} onChange={e => setQuantum(Number(e.target.value))} />
        </div>
      )}
      <button onClick={loadSampleData} style={{ marginLeft: "auto", display: "flex", gap: "8px" }}>
        <TrendingUp size={18} /> Load Sample
      </button>
    </div>
  </div>
);

export default OptionsPanel;