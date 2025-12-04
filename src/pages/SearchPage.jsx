import React from 'react'
import { LinearSearch } from '../components/searching/LinearSearch'
import BinarySearch from '../components/searching/BinarySearch';
import { useState } from 'react';
import InterpolationSearch from '../components/searching/InterpolationSearch';
import { ExponentialSearch } from '../components/searching/ExponentialSearch';
export const SearchPage = () => {
  const [array, setarray] = useState([10, 20, 3, 12, 8, 15]);
  const [target, settarget] = useState(8);
  const [speed, setspeed] = useState(200);
  const [algo, setalgo] = useState("linear")
  return (
    <div className='p-6'>
      <h1>Searching Visualiser</h1>
      <div className='flex gap-4 mt-4'>
        <input type="text" value={array} onChange={e => setarray(e.target.value.split(",").map(Number))} className='border px-2 py-1' />
        <input type="number" value={target} onChange={e => settarget(Number(e.target.value))} className='border px-2 py-1' />
        <input value={speed} type='range' min={50} max={1000} onChange={e => setspeed(Number(e.target.value))} />
      </div>
      <select value={algo} onChange={(e) => setalgo(e.target.value)} className='border px-2 py-1'>
        <option value="linear">Linear Search</option>
        <option value="binary">Binary Search</option>
        <option value="interpolation">Interpolation Search</option>
        <option value="exponential">Exponential Search</option>
      </select>
      <div className='mt-6'>
        {algo === "linear" && (<LinearSearch array={array} target={target} speed={speed} />)}
        {algo === "binary" && (<BinarySearch array={array} target={target} speed={speed} />)}
        {algo === "interpolation" && (
          <InterpolationSearch
            array={[...array].sort((a, b) => a - b)}//sorting jaruri hai iss sorting ke liye
            target={target}
            speed={speed}
          />
        )}
        {algo === "exponential" && (<ExponentialSearch array={[...array].sort((a, b) => a - b)} target={target} speed={speed} />)}
      </div>
    </div>
  )
}
