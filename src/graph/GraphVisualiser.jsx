import React, { useState, useRef, useContext } from "react";
import { Graph } from "./Graph";
import { GraphNode } from "./GraphNode";
import { GraphEdge } from "./GraphEdge";
import { GraphContext } from "../GraphContext";
export const GraphVisualiser = () => {
    const graph = useContext(GraphContext);

    const [nodes, setNodes] = useState([]);
    const [edges, setEdges] = useState([]);
    const [highlight, setHighlight] = useState([]);

    const [inputNode, setInputNode] = useState("");
    const [inputEdge, setInputEdge] = useState({ from: "", to: "",weight:1});

    // --- Add Node ---
    const addNode = () => {
        const val = inputNode.trim();
        if (!val) return;

        graph.addnodes(val);
        updateGraph();
        setInputNode("");
    };
    const updateAdjlist=()=>{
        setadjList(graph.getadjlist());
    }
    // --- Add Edge ---
    const addEdge = () => {
        const { from, to } = inputEdge;
        if (!from || !to) return;

        graph.addEdge(from, to,parseInt(inputEdge.weight));
        updateGraph();
        setInputEdge({ from: "", to: "",weight:1 });
    };

    // --- Sync React state with Graph internal data ---
    const updateGraph = () => {
        const nodesArr = Array.from(graph.nodes).map(val => ({
            value: val,
            ...graph.position.get(val),
        }));

        const edgesArr = [];
        graph.adjlist.forEach((neigh, node) => {
            const fromPos = graph.position.get(node);
            neigh.forEach(n => {
                const toPos = graph.position.get(n.node);
                edgesArr.push({ from: fromPos, to: toPos,weight:n.weight});

            });
        });

        setNodes(nodesArr);
        setEdges(edgesArr);
    };

    // --- Animation ---
    const animateTrav = (steps) => {
        let i = 0;
        setHighlight([]);

        function next() {
            if (i >= steps.length) return;

            const{src,dest}=steps[i];
            setHighlight([src,dest,`${src}-${dest}`]);//to highlight nodes and edges both
            i++;
            setTimeout(next, 600);
        }
        next();
    };
    //--Cycle detection--
    const detectcycle=()=>{
        const {hasCycle,steps}=graph.hasCycleUndirected();
        animateTrav(steps);
        setTimeout(() => {
            alert(hasCycle? "Cycle hai":"No Cycle")
        }, steps.length*600+200);
    }

    return (
        <div className="p-4 h-screen bg-gray-50">
            <h2 className="font-bold text-4xl mb-4">Graph Visualiser</h2>

            {/* Inputs */}
            <div className="flex gap-4 mb-4">
                <input
                    value={inputNode}
                    onChange={e => setInputNode(e.target.value)}
                    placeholder="Add Node"
                    className="border px-2 py-1 rounded"
                />
                <button onClick={addNode} className="bg-blue-600 text-white px-3 py-1 rounded">
                    Add Node
                </button>

                <input
                    value={inputEdge.from}
                    onChange={e => setInputEdge({ ...inputEdge, from: e.target.value })}
                    placeholder="From"
                    className="border px-2 py-1 rounded"
                />
                <input
                    value={inputEdge.to}
                    onChange={e => setInputEdge({ ...inputEdge, to: e.target.value })}
                    placeholder="To"
                    className="border px-2 py-1 rounded"
                />
                <button onClick={addEdge} className="bg-green-600 text-white px-3 py-1 rounded">
                    Add Edge
                </button>
                <input value={inputEdge.weight} onChange={e=>setInputEdge({...inputEdge,weight:e.target.value})} placeholder="weight" className="border px-2 py-1 rounded"/>
            </div>

            {/* Traversal Buttons */}
            <div className="flex gap-4 mb-4">
                <button
                    onClick={() => animateTrav(graph.bfs(nodes[0]?.value))}
                    className="bg-yellow-500 px-3 py-1 rounded"
                >
                    BFS

                </button>

                <button
                    onClick={() => animateTrav(graph.dfs(nodes[0]?.value))}
                    className="bg-red-500 px-3 py-1 rounded"
                >
                    DFS
                </button>
                <button onClick={()=>animateTrav(graph.dijkstra(nodes[0]?.value))} className="bg-purple-600 text-white px-3 py-1 rounded">Djikstra</button>
                <button onClick={()=>animateTrav(graph.kruskal(nodes[0]?.value))} className="bg-orange-600 text-white px-3 py-1 rounded">Kruskal</button>
                <button onClick={detectcycle} className="bg-red-600 text-white px-3 py-1 rounded">Detect Cycle</button>
            </div>

            {/* Canvas */}
            <div style={{display:"flex",gap:"20px"}}>
            <svg width="100%" height="400" style={{ border: "1px solid black", borderRadius: "8px" }}>
                <defs>
            
        <marker
            id="arrowhead"
            markerWidth="10"
            markerHeight="10"
            refX="10"
            refY="5"
            orient="auto"
        >
            <polygon points="0 0, 10 5, 0 10" fill="gray" />
        </marker> 
                </defs>
                {edges.map((e, i) => (
                    <GraphEdge key={i} from={e.from} to={e.to} weight={e.weight} />
                ))}

                {nodes.map((n, i) => (
                    <GraphNode
                        key={i}
                        x={n.x}
                        y={n.y}
                        value={n.value}
                        highlight={highlight.includes(n.value)}
                    />
                ))}
            </svg>
            </div>
        </div>
    );
};
