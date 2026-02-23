import React from "react";
import { Play, Plus, RotateCcw } from "lucide-react";

const ActionButtons = ({ addProcess, runScheduler, resetAll, hasProcesses }) => (
  <div style={{ display: "flex", gap: "15px", justifyContent: "center" }}>
    <button onClick={addProcess}><Plus size={20} /> Add Process</button>
    <button onClick={runScheduler} disabled={!hasProcesses}><Play size={20} /> Run Scheduler</button>
    <button onClick={resetAll}><RotateCcw size={20} /> Reset All</button>
  </div>
);

export default ActionButtons;