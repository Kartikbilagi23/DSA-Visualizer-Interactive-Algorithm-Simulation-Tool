import React from 'react'

export const Adjlist = ({ adj }) => {
  return (
    <div
      style={{
        padding: "10px",
        background: "#222",
        color: "white",
        borderRadius: "10px",
        width: "300px",
        fontFamily: "monospace",
        marginLeft:"34%"
      }}
    >
      <h3>Adjacency List</h3>

      {Object.keys(adj).map((src) => (
        <div key={src} style={{ marginBottom: "8px" }}>
          <strong>{src} → </strong>
          {adj[src].map((n, i) => (
            <span key={i}>
              {n.node} ({n.weight})
              {i < adj[src].length - 1 ? ", " : ""}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
};

