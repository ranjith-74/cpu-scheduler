// CPU Scheduling Algorithms in plain JavaScript

export const runFCFS = (procs) => {
  const sorted = [...procs].sort((a, b) => a.arrival - b.arrival);
  const timelineData = [];
  const metricsData = [];
  let time = 0;

  for (let p of sorted) {
    if (time < p.arrival) time = p.arrival;
    const start = time;
    const end = time + p.burst;
    timelineData.push({ processId: p.id, start, end });

    metricsData.push({
      id: p.id,
      completion: end,
      turnaround: end - p.arrival,
      waiting: start - p.arrival,
      response: start - p.arrival
    });
    time = end;
  }
  return { timeline: timelineData, metrics: metricsData, endTime: time };
};

export const runSJF = (procs, preemptive) => {
  const timelineData = [];
  const metricsData = [];
  const n = procs.length;
  const remaining = procs.map(p => p.burst);
  const completed = Array(n).fill(false);
  const response = Array(n).fill(-1);
  let time = 0, completedCount = 0;

  while (completedCount < n) {
    let idx = -1, minBurst = Infinity;
    for (let i = 0; i < n; i++) {
      if (!completed[i] && procs[i].arrival <= time && remaining[i] < minBurst && remaining[i] > 0) {
        minBurst = remaining[i];
        idx = i;
      }
    }
    if (idx === -1) { time++; continue; }
    if (response[idx] === -1) response[idx] = time - procs[idx].arrival;
    const start = time;

    if (preemptive) {
      remaining[idx]--; time++;
      if (timelineData.length > 0 && timelineData[timelineData.length - 1].processId === procs[idx].id) {
        timelineData[timelineData.length - 1].end = time;
      } else {
        timelineData.push({ processId: procs[idx].id, start, end: time });
      }
      if (remaining[idx] === 0) {
        completed[idx] = true; completedCount++;
        metricsData.push({
          id: procs[idx].id,
          completion: time,
          turnaround: time - procs[idx].arrival,
          waiting: time - procs[idx].arrival - procs[idx].burst,
          response: response[idx]
        });
      }
    } else {
      time += remaining[idx]; remaining[idx] = 0;
      completed[idx] = true; completedCount++;
      timelineData.push({ processId: procs[idx].id, start, end: time });
      metricsData.push({
        id: procs[idx].id,
        completion: time,
        turnaround: time - procs[idx].arrival,
        waiting: start - procs[idx].arrival,
        response: response[idx]
      });
    }
  }
  return { timeline: timelineData, metrics: metricsData, endTime: time };
};

export const runPriority = (procs, preemptive) => {
  const timelineData = [];
  const metricsData = [];
  const n = procs.length;
  const remaining = procs.map(p => p.burst);
  const completed = Array(n).fill(false);
  const response = Array(n).fill(-1);
  let time = 0, completedCount = 0;

  while (completedCount < n) {
    let idx = -1, highestPriority = Infinity;
    for (let i = 0; i < n; i++) {
      if (!completed[i] && procs[i].arrival <= time && procs[i].priority < highestPriority && remaining[i] > 0) {
        highestPriority = procs[i].priority;
        idx = i;
      }
    }
    if (idx === -1) { time++; continue; }
    if (response[idx] === -1) response[idx] = time - procs[idx].arrival;
    const start = time;

    if (preemptive) {
      remaining[idx]--; time++;
      if (timelineData.length > 0 && timelineData[timelineData.length - 1].processId === procs[idx].id) {
        timelineData[timelineData.length - 1].end = time;
      } else {
        timelineData.push({ processId: procs[idx].id, start, end: time });
      }
      if (remaining[idx] === 0) {
        completed[idx] = true; completedCount++;
        metricsData.push({
          id: procs[idx].id,
          completion: time,
          turnaround: time - procs[idx].arrival,
          waiting: time - procs[idx].arrival - procs[idx].burst,
          response: response[idx]
        });
      }
    } else {
      time += remaining[idx]; remaining[idx] = 0;
      completed[idx] = true; completedCount++;
      timelineData.push({ processId: procs[idx].id, start, end: time });
      metricsData.push({
        id: procs[idx].id,
        completion: time,
        turnaround: time - procs[idx].arrival,
        waiting: start - procs[idx].arrival,
        response: response[idx]
      });
    }
  }
  return { timeline: timelineData, metrics: metricsData, endTime: time };
};

export const runRoundRobin = (procs, timeQuantum) => {
  const timelineData = [];
  const metricsData = [];
  const n = procs.length;
  const remaining = procs.map(p => p.burst);
  const response = Array(n).fill(-1);
  const queue = [];
  const visited = Array(n).fill(false);
  let time = 0, completedCount = 0;

  for (let i = 0; i < n; i++) {
    if (procs[i].arrival === 0) { queue.push(i); visited[i] = true; }
  }

  while (completedCount < n) {
    if (queue.length === 0) {
      time++;
      for (let i = 0; i < n; i++) {
        if (!visited[i] && procs[i].arrival <= time && remaining[i] > 0) {
          queue.push(i); visited[i] = true;
        }
      }
      continue;
    }
    const idx = queue.shift();
    if (response[idx] === -1) response[idx] = time - procs[idx].arrival;
    const start = time;
    const execTime = Math.min(remaining[idx], timeQuantum);
    remaining[idx] -= execTime; time += execTime;
    timelineData.push({ processId: procs[idx].id, start, end: time });

    for (let i = 0; i < n; i++) {
      if (!visited[i] && procs[i].arrival <= time && remaining[i] > 0) {
        queue.push(i); visited[i] = true;
      }
    }
    if (remaining[idx] === 0) {
      completedCount++;
      metricsData.push({
        id: procs[idx].id,
        completion: time,
        turnaround: time - procs[idx].arrival,
        waiting: time - procs[idx].arrival - procs[idx].burst,
        response: response[idx]
      });
    } else {
      queue.push(idx);
    }
  }
  return { timeline: timelineData, metrics: metricsData, endTime: time };
};