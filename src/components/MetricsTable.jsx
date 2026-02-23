import React from "react";
import { TrendingUp } from "lucide-react";

const MetricsTable = ({ metrics, processes }) => (
  <div style={{ padding: "30px" }}>
    <h3><TrendingUp size={22} /> Detailed Process Metrics</h3>
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr>
          <th>Process</th>
          <th>Completion</th>
          <th>Turnaround</th>
          <th>Waiting</th>
          <th>Response</th>
        </tr>
      </thead>
      <tbody>
        {metrics.map(m => {
          const process = processes.find(p => p.id === m.id);
          return (
            <tr key={m.id}>
              <td>P{m.id}</td>
              <td>{m.completion}</td>
              <td>{m.turnaround}</td>
              <td>{m.waiting}</td>
              <td>{m.response}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
);

export default MetricsTable;