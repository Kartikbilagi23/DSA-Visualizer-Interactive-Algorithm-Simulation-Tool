import React from 'react'

const SummaryTab = ({graph}) => {
    const nodes=[...graph.nodes]
    let edgeCount=0;
    graph.adjlist.forEach(neigh=>{
        edgeCount+=neigh.length;
    })
    edgeCount/=2;
  return (
    <div>
        <h3 className='text-4xl mb-11'>Graph Summary</h3>
        <p className='text-2xl mb-3'>Total Nodes:{nodes.length}</p>
        <p className='text-2xl mb-3'>Total Edges:{edgeCount}</p>
        <p className='text-xl'>Directed:No</p>
    </div>
  )
}

export default SummaryTab