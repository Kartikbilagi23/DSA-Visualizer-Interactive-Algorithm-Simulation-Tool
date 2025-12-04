// src/GraphContext.jsx
import React, { createContext, useRef } from "react";
import { Graph } from "./graph/Graph";

export const GraphContext = createContext();

export const GraphProvider = ({ children }) => {
  const graphRef = useRef(null);
  if (!graphRef.current) graphRef.current = new Graph();

  return (
    <GraphContext.Provider value={graphRef.current}>
      {children}
    </GraphContext.Provider>
  );
};
