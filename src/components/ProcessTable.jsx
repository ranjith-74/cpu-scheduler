import React from "react";
import { Trash2 } from "lucide-react";

const ProcessTable = ({ processes, algoMeta, updateProcess, deleteProcess }) => (
  <div style={{ padding: "30px" }}>
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr>
          <th>Process</th>
          <th>Arrival</th>
          <th>Burst</th>
          {algoMeta.usePriority && <th>Priority</th>}
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {processes.map(p => (
          <tr key={p.id}>
            <td>P{p.id}</td>
            <td><input type="number" value={p.arrival} onChange={e => updateProcess(p.id, "arrival", +e.target.value)} /></td>
            <td><input type="number" value={p.burst} onChange={e => updateProcess(p.id, "burst", +e.target.value)} /></td>
            {algoMeta.usePriority && (
              <td><input type="number" value={p.priority} onChange={e => updateProcess(p.id, "priority", +e.target.value)} /></td>
            )}
            <td><button onClick={() => deleteProcess(p.id)}><Trash2 size={18} /> Delete</button></td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default ProcessTable;