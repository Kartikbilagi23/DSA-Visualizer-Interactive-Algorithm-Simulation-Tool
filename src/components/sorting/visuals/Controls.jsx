import React from "react";
export const Controls = ({
    generatearray,
    speed,
    setspeed,
    running,
    startMerge,
    startBubble,
    startQuick,
    startheap,
    startinsertion,
    startselection,
}) => {
    return (
        <div className="controls">
            <button onClick={generatearray} disabled={running}>
                Generate Array
            </button>

            <input
                type="range"
                min="20"
                max="500"
                value={speed}
                onChange={(e) => setspeed(Number(e.target.value))}
            />

            <button className="btn" onClick={startMerge} disabled={running}>Merge Sort</button>
            <button className="btn" onClick={startBubble} disabled={running}>Bubble Sort</button>
            <button className="btn" onClick={startQuick} disabled={running}>Quick Sort</button>
            <button className="btn" onClick={startheap} disabled={running}>Heap Sort</button>
            <button className="btn" onClick={startinsertion} disabled={running}>Insertion Sort</button>
            <button className="btn" onClick={startselection} disabled={running}>Selection Sort</button>
        </div>
    );
};
