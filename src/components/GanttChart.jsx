import React from "react";
import { Clock } from "lucide-react";

const GanttChart = ({ timeline, processes }) => (
  <div style={{ padding: "30px" }}>
    <h2><Clock size={24} /> Gantt Chart Timeline</h2>
    <div style={{ display: "flex", gap: "5px", overflowX: "auto" }}>
      {timeline.map((slot, i) => {
        const process = processes.find(p => p.id === slot.processId);
        const width = Math.max(80, (slot.end - slot.start) * 60);
        return (
          <div key={i} style={{ background: process?.color || "#ccc", width: `${width}px`, textAlign: "center" }}>
            P{slot.processId}
            <div>{slot.start} — {slot.end}</div>
          </div>
        );
      })}
    </div>
  </div>
);

export default GanttChart;