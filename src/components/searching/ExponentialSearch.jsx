import React, { useState } from 'react';

export const ExponentialSearch = ({ array, target, speed }) => {
  const [low, setLow] = useState(null);
  const [mid, setMid] = useState(null);
  const [high, setHigh] = useState(null);
  const [rangeEnd, setRangeEnd] = useState(null);
  const [found, setFound] = useState(false);
  const [running, setRunning] = useState(false);

  const delay = (ms) => new Promise((res) => setTimeout(res, ms));

  const binarySearch = async (l, h) => {
    while (l <= h) {
      const m = Math.floor((l + h) / 2);
      setLow(l);
      setHigh(h);
      setMid(m);
      await delay(speed);

      if (array[m] === target) {
        setFound(true);
        setRunning(false);
        return;
      }
      if (array[m] < target) {
        l = m + 1;
      } else {
        h = m - 1;
      }
    }
    setRunning(false);
  };

  const startSearching = async () => {
    setRunning(true);
    setFound(false);
    setLow(null);
    setHigh(null);
    setMid(null);
    setRangeEnd(null);

    if (array.length === 0 || target < array[0]) {
      setRunning(false);
      return;
    }

    if (array[0] === target) {
      setRangeEnd(0);
      setFound(true);
      setRunning(false);
      return;
    }

    // Exponential phase
    let i = 1;
    let lastIndex = 0;
    while (i < array.length && array[i] <= target) {
      lastIndex = i;
      setRangeEnd(lastIndex);
      await delay(speed);
      i *= 2;
    }

    const l = Math.floor(i / 2);
    const h = Math.min(i, array.length - 1);
    setLow(l);
    setHigh(h);
    setRangeEnd(h);
    await delay(speed);

    await binarySearch(l, h);
  };

  const reset = () => {
    setFound(false);
    setHigh(null);
    setLow(null);
    setMid(null);
    setRangeEnd(null);
    setRunning(false);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex gap-2">
        <button
          onClick={startSearching}
          disabled={running}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Start
        </button>
        <button
          onClick={reset}
          className="px-4 py-2 bg-gray-500 text-white rounded"
        >
          Reset
        </button>
      </div>

      <div className="flex gap-2">
        {array.map((val, idx) => {
          const bsRange = low !== null && high !== null && idx >= low && idx <= high;
          const isMid = idx === mid;
          const isRangeEnd = idx === rangeEnd;

          let bgColor = 'bg-white';

          if (isMid && found) bgColor = 'bg-green-400';
          else if (isMid) bgColor = 'bg-yellow-300';
          else if (isRangeEnd) bgColor = 'bg-purple-300';
          else if (bsRange) bgColor = 'bg-blue-100';

          return (
            <div
              key={idx}
              className={`w-12 h-12 flex items-center justify-center border rounded ${bgColor}`}
            >
              {val}
            </div>
          );
        })}
      </div>

      {found && <p className="font-bold text-green-600">Found!</p>}
      {!found && !running && mid !== null && (
        <p className="font-bold text-red-600">Not Found!</p>
      )}
    </div>
  );
};
