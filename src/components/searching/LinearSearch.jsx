import React, { useState } from 'react'

export const LinearSearch = ({ array, target, speed }) => {
    const [currentIdx, setcurrentIdx] = useState(null);
    const [found, setfound] = useState(false);
    const [running, setrunning] = useState(false);

    const delay = (ms) => new Promise(res => setTimeout(res, ms));

    const startsearch = async () => {
        setrunning(true);
        setfound(false);
        setcurrentIdx(null);

        for (let i = 0; i < array.length; i++) {
            setcurrentIdx(i);
            await delay(speed);

            if (array[i] === target) {
                setfound(true);
                setrunning(false);
                return;
            }
        }

        setrunning(false);
    };

    const reset = () => {
        setcurrentIdx(null);
        setfound(false);
        setrunning(false);
    };

    return (
        <div className='flex flex-col items-center gap-4'>
            <div className='flex gap-2'>
                <button
                    onClick={startsearch}
                    disabled={running}
                    className='px-4 py-2 bg-blue-500 text-white rounded'
                >
                    Start
                </button>

                <button onClick={reset} className='px-4 py-2 bg-gray-300 rounded'>
                    Reset
                </button>
            </div>

            <div className='flex gap-2'>
                {array.map((val, idx) => (
                    <div
                        key={idx}
                        className={`m-2 w-12 h-12 flex items-center justify-center border rounded 
                            ${
                                found && idx === currentIdx
                                    ? "bg-green-400"
                                    : idx === currentIdx
                                    ? "bg-yellow-300"
                                    : "bg-white"
                            }
                        `}
                    >
                        {val}
                    </div>
                ))}
            </div>

            {found && <p className='text-green-600 font-bold'>Found!</p>}
            {!found && !running && currentIdx !== null && (
                <p className='text-red-600 font-bold'>Not Found!</p>
            )}
        </div>
    );
};
