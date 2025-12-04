import React, { useState } from "react";

const InterpolationSearch = ({ array, target, speed }) => {
    const [low, setLow] = useState(null);
    const [mid, setMid] = useState(null);
    const [high, setHigh] = useState(null);
    const [found, setFound] = useState(false);
    const [running, setRunning] = useState(false);

    const delay = (ms) => new Promise((res) => setTimeout(res, ms));

    const startsearch = async () => {
        let l = 0;
        let h = array.length - 1;

        setFound(false);
        setRunning(true);

        while (l <= h && target >= array[l] && target <= array[h]) {
            let m = l + Math.floor(((target - array[l]) * (h - l)) / (array[h] - array[l]));

            setLow(l);
            setMid(m);
            setHigh(h);

            await delay(speed);

            if (array[m] === target) {
                setFound(true);
                setRunning(false);
                return;
            }

            if (array[m] < target) l = m + 1;
            else h = m - 1;
        }


        setRunning(false);
    };

    const reset = () => {
        setLow(null);
        setMid(null);
        setHigh(null);
        setRunning(false);
        setFound(false);
    };

    return (
        <div className="flex flex-col items-center gap-4">
            <div className="flex gap-2">
                <button
                    onClick={startsearch}
                    disabled={running}
                    className="px-4 py-2 bg-blue-500 text-white rounded"
                >
                    Start
                </button>
                <button onClick={reset} className="px-4 py-2 bg-gray-500 text-white rounded">
                    Reset
                </button>
            </div>

            {/* Visualization */}
            <div className="flex gap-2">
                {array.map((val, idx) => {
                    const isLow = idx === low;
                    const isHigh = idx === high;
                    const isMid = idx === mid;

                    const activeRange =
                        low !== null && high !== null && idx >= low && idx <= high;

                    return (
                        <div
                            key={idx}
                            className={`w-12 h-12 flex items-center justify-center border rounded
                                ${activeRange ? "bg-blue-100" : "bg-white"}
                                ${isMid ? "bg-yellow-300" : ""}
                                ${found && isMid ? "bg-green-400" : ""}`}
                        >
                            {val}
                        </div>
                    );
                })}
            </div>

            {mid !== null && (
                <p className="text-sm text-gray-600">
                    low={low} mid={mid} high={high}
                </p>
            )}

            {found && <p className="text-green-600 font-bold">Found!</p>}

            {!found && !running && mid !== null && (
                <p className="text-red-600 font-bold">Not Found!</p>
            )}
        </div>
    );
};

export default InterpolationSearch;
