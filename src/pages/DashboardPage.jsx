import React, { useContext, useState } from "react";
import { GraphContext } from "../GraphContext";
import { Dashboard } from "../components/Dashboard";
import { Adjlist } from "../components/Adjlist";

export const DashboardPage = () => {
  const graph = useContext(GraphContext);
  const [adjList, setAdjList] = useState({});

  const updateAdjList = () => setAdjList(graph.getadjlist());

  return (
    <>
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
      <Dashboard graph={graph} algoOutput={[]} />
      <Adjlist adj={adjList} />
      <button onClick={updateAdjList} className="bg-red-600 text-white px-3 py-1 rounded mt-2">
        Show Adj List
      </button>
    </div>
  </>
  );
};
