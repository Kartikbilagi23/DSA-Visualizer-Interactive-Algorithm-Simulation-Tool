import React from 'react'
import { Link } from 'react-router-dom'
const Visualizer = () => {
  return (
    <div className='p-10 text-center '>
        <h2 className='text-3xl font-bold mb-4'>Choose a Visualizer</h2>
        <div className='flex justify-center space-x-6 mt-6'>
            <Link className='bg-green-600 text-white px-6 py-3 rounded-lg shadow' to="/visualiser/search">Searching Visualizer</Link>
            <Link className='bg-purple-600 text-white px-6 py-3 rounded-lg shadow' to="/visualiser/sorting">Sorting Visualizer</Link>
            <Link className='bg-orange-600 text-white px-6 py-3 rounded-lg shadow' to="/visualiser/tree">Tree Visualizer</Link>
            <Link className='bg-pink-600 text-white px-6 py-3 rounded-lg shadow' to="/visualiser/graph">Graph Visualiser</Link>
        </div>
    </div>
  )
}

export default Visualizer