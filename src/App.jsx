import React, { useState } from "react";
import Header from "./components/Header";
import AlgorithmSelector from "./components/AlgorithmSelector";
import OptionsPanel from "./components/OptionsPanel";
import ActionButtons from "./components/ActionButtons";
import ProcessTable from "./components/ProcessTable";
import GanttChart from "./components/GanttChart";
import MetricCard from "./components/MetricCard";
import MetricsTable from "./components/MetricsTable";

import { runFCFS, runSJF, runPriority, runRoundRobin } from "./utils/algorithms";

const COLORS = [
  "#FF6B6B", "#4ECDC4", "#45B7D1", "#FFA07A", "#98D8C8",
  "#F7DC6F", "#BB8FCE", "#85C1E2", "#F8B739", "#52B788"
];

const algorithms = [
  { value: "fcfs", label: "FCFS", description: "First Come First Serve - Non-preemptive", preemptive: false, quantum: false, usePriority: false, icon: "⏰" },
  { value: "sjf", label: "SJF", description: "Shortest Job First", preemptive: true, quantum: false, usePriority: false, icon: "⚡" },
  { value: "priority", label: "Priority", description: "Priority Scheduling", preemptive: true, quantum: false, usePriority: true, icon: "🎯" },
  { value: "rr", label: "Round Robin", description: "Time quantum based preemptive", preemptive: false, quantum: true, usePriority: false, icon: "🔄" }
];

const App = () => {
  const [processes, setProcesses] = useState([]);
  const [algorithm, setAlgorithm] = useState("fcfs");
  const [isPreemptive, setIsPreemptive] = useState(false);
  const [timeline, setTimeline] = useState([]);
  const [metrics, setMetrics] = useState([]);
  const [avgTurnaround, setAvgTurnaround] = useState("");
  const [avgWaiting, setAvgWaiting] = useState("");
  const [avgResponse, setAvgResponse] = useState("");
  const [quantum, setQuantum] = useState(2);
  const [cpuUtilization, setCpuUtilization] = useState("");
  const [throughput, setThroughput] = useState("");

  const algoMeta = algorithms.find(a => a.value === algorithm);

  const addProcess = () => {
    const newId = processes.length + 1;
    const color = COLORS[(newId - 1) % COLORS.length];
    setProcesses([...processes, { id: newId, arrival: 0, burst: 1, priority: 1, remaining: 1, color }]);
  };

  const deleteProcess = (id) => {
    setProcesses(processes.filter(p => p.id !== id));
  };

  const updateProcess = (id, field, value) => {
    setProcesses(processes.map(p => {
      if (p.id === id) {
        const updated = { ...p, [field]: Number(value) };
        if (field === "burst") updated.remaining = Number(value);
        return updated;
      }
      return p;
    }));
  };

  const runScheduler = () => {
    if (processes.length === 0) return;

    let result;
    switch (algorithm) {
      case "fcfs": result = runFCFS(processes); break;
      case "sjf": result = runSJF(processes, isPreemptive); break;
      case "priority": result = runPriority(processes, isPreemptive); break;
      case "rr": result = runRoundRobin(processes, quantum); break;
      default: result = runFCFS(processes);
    }

    setTimeline(result.timeline);
    setMetrics(result.metrics);

    const totalBurstTime = processes.reduce((sum, p) => sum + p.burst, 0);
    setCpuUtilization(((totalBurstTime / result.endTime) * 100).toFixed(2));
    setThroughput((processes.length / result.endTime).toFixed(3));

    setAvgTurnaround((result.metrics.reduce((sum, m) => sum + m.turnaround, 0) / result.metrics.length).toFixed(2));
    setAvgWaiting((result.metrics.reduce((sum, m) => sum + m.waiting, 0) / result.metrics.length).toFixed(2));
    setAvgResponse((result.metrics.reduce((sum, m) => sum + m.response, 0) / result.metrics.length).toFixed(2));
  };

  const resetAll = () => {
    setProcesses([]);
    setTimeline([]);
    setMetrics([]);
    setAvgTurnaround("");
    setAvgWaiting("");
    setAvgResponse("");
    setCpuUtilization("");
    setThroughput("");
  };

  const loadSampleData = () => {
    const samples = [
      { id: 1, arrival: 0, burst: 4, priority: 2, remaining: 4, color: COLORS[0] },
      { id: 2, arrival: 1, burst: 3, priority: 1, remaining: 3, color: COLORS[1] },
      { id: 3, arrival: 2, burst: 1, priority: 3, remaining: 1, color: COLORS[2] },
      { id: 4, arrival: 3, burst: 5, priority: 4, remaining: 5, color: COLORS[3] },
      { id: 5, arrival: 4, burst: 2, priority: 2, remaining: 2, color: COLORS[4] }
    ];
    setProcesses(samples);
  };

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", padding: "20px 10px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", background: "white", borderRadius: "24px", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}>
        
        <Header />

        <div style={{ padding: "30px" }}>
          <AlgorithmSelector algorithms={algorithms} algorithm={algorithm} setAlgorithm={setAlgorithm} setIsPreemptive={setIsPreemptive} />
          <OptionsPanel algoMeta={algoMeta} isPreemptive={isPreemptive} setIsPreemptive={setIsPreemptive} quantum={quantum} setQuantum={setQuantum} loadSampleData={loadSampleData} />
          <ActionButtons addProcess={addProcess} runScheduler={runScheduler} resetAll={resetAll} hasProcesses={processes.length > 0} />
        </div>

        {processes.length > 0 && <ProcessTable processes={processes} algoMeta={algoMeta} updateProcess={updateProcess} deleteProcess={deleteProcess} />}
        {timeline.length > 0 && <GanttChart timeline={timeline} processes={processes} />}

        {metrics.length > 0 && (
          <div style={{ padding: "30px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "15px" }}>
              <MetricCard title="Avg Turnaround" value={avgTurnaround} unit="ms" color="#667eea" icon="🔄" />
              <MetricCard title="Avg Waiting" value={avgWaiting} unit="ms" color="#38ef7d" icon="⏱️" />
              <MetricCard title="Avg Response" value={avgResponse} unit="ms" color="#f5576c" icon="⚡" />
              <MetricCard title="CPU Utilization" value={cpuUtilization} unit="%" color="#ff9800" icon="📊" />
              <MetricCard title="Throughput" value={throughput} unit="proc/ms" color="#764ba2" icon="🚀" />
            </div>
            <MetricsTable metrics={metrics} processes={processes} />
          </div>
        )}

        <div style={{ padding: "20px", textAlign: "center", background: "#f8f9fa", color: "#7f8c8d" }}>
          🎓 CPU Scheduling Algorithm Visualizer
        </div>
      </div>
    </div>
  );
};

export default App;