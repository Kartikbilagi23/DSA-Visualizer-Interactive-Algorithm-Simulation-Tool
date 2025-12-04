import React from 'react'
import { useState } from 'react';
import { BST } from './BST'
import setlayout from "./layout"
import { Treenode } from './Node';
import '../components/Treevis.css'
import '../components/sorting/styles/sorting.css'
const tree = new BST();
export default function TreeVisualiser() {
    const [input, setinput] = useState("")
    const [nodes, setnodes] = useState([])
    const [edges, setedges] = useState([])
    const [highlight, sethighlight] = useState([])
    const [sortedList, setsortedList] = useState([])

    const handleinsert = () => {
        const val = parseInt(input);
        if (isNaN(val)) return;

        tree.insert(val);

        const { nodes: layoutNodes, edges: layoutEdges } = setlayout(tree.root);
        setnodes(layoutNodes);
        setedges(layoutEdges);

        setinput("");
    };

    const handlesearch = async () => {
        const val = parseInt(input);
        if (isNaN(val)) {
            return;
        }
        const { found, highlightPath } = tree.search(val, []);
        for (let i = 0; i < highlightPath.length; i++) {
            sethighlight([highlightPath[i]]);
            await new Promise(r => setTimeout(r, 300));
        }
        if (!found) alert(`${val} not found in BST`);
        else {
            alert(`${val} found in BST`)
        }
        sethighlight([])
    }
    function animatetrav(steps) {
        let i = 0;
        sethighlight([]);
        setsortedList([]);
        function highlightnext() {
            if (i >= steps.length) return;
            const node = steps[i];
            sethighlight([node.val]);
            setsortedList(prev => [...prev, node.val]);
            i++;
            setTimeout(highlightnext, 700);
        }
        highlightnext();
    }
    return (
        <div className='h-[914px]'>
            <h2 className='font-bold text-4xl mb-2.5'>BST Visualizer</h2>
            <div className='flex justify-evenly mb-2.5'>
                <input value={input} onChange={(e) => setinput(e.target.value)} placeholder='Enter value' />
                <button className='btn' onClick={handleinsert}>Insert</button>
                <button className='btn' onClick={handlesearch}>Search</button>
            </div>
            <div className='flex justify-around mb-2.5'>
<button className='btn' onClick={() => animatetrav(tree.inordertrav())}>Inorder</button>
<button className='btn' onClick={() => animatetrav(tree.preordertrav())}>Preorder</button>
<button className='btn' onClick={() => animatetrav(tree.postordertrav())}>Postorder</button>
<button className='btn' onClick={() => animatetrav(tree.levelordertrav())}>Level Order</button>
            </div>
            <div>
                <h1>Output of traversal is below</h1>
            </div>
            <svg width="[100%]" height="600" style={{ border: "1px solid black" }}>
                {edges.map((e, i) => (
                    <line
                        key={i}
                        x1={e.x1}
                        y1={e.y1}
                        x2={e.x2}
                        y2={e.y2}
                        stroke="black"
                        strokeWidth="2"
                    />
                ))}

                {nodes.map((n, idx) => (
                    <Treenode
                        key={idx}
                        x={n.x}
                        y={n.y}
                        value={n.value}
                        highlight={highlight.includes(n.val)}
                    />
                ))}
            </svg>
            <div className='sorted-container'>
                <h3 className='font-bold text-2xl mt-4'>Traversal Tree Output:</h3>
                <div className='flex gap-2 mt-2 h-[6vh]'>
                    {sortedList.map((val,idx) => (
                        <div key={idx} className='px-3 py-1 bg-blue-600 text-white rounded-2xl font-bold animate-pop'>
                            {val}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
