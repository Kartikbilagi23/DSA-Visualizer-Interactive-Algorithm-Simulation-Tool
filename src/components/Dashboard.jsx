import React, { useState } from 'react';
import SummaryTab from '../components/SummaryTab'
import {AlgoTab} from '../components/AlgoTab'
import {AdjTab} from '../components/AdjTab'
import {EdgeTab} from '../components/EdgeTab'

export const Dashboard = ({ graph, algoOutput }) => {
  const [tab, setTab] = useState("summary");
  if (!graph || !graph.adjlist) {
    return (
      <div style={{color:"white", padding:"20px"}}>
         Loading graph...
      </div>
    )
  }
  // Convert Map → simple object
  const adj = {};
  graph.adjlist.forEach((neigh, src) => {
    adj[src] = neigh;
  });

  const edges = graph.getalledges ? graph.getalledges() : [];

  return (
    <div
      style={{
        width: "100%",
        background: "#1e1e1e",
        color: "white",
        padding: "15px",
        borderRadius: "10px",
        height: "500px",
        overflowY: "auto"
      }}
    >
      {/* Tabs */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
        {["summary", "adj", "edges", "algo"].map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              padding: "6px 12px",
              borderRadius: "6px",
              background: tab === t ? "#4b8bff" : "#333",
              border: "none",
              color: "white",
              cursor: "pointer"
            }}
          >
            {t.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ marginTop: "10px" }}>
        {tab === 'summary' && <SummaryTab graph={graph} />}
        {tab === 'adj' && <AdjTab adj={adj} />}
        {tab === 'edges' && <EdgeTab edges={edges} />}
        {tab === 'algo' && <AlgoTab output={algoOutput} />}
      </div>
    </div>
  );
};
