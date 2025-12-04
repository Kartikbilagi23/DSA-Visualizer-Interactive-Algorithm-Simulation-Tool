import React, { useState } from 'react'
import { Controls } from "./visuals/Controls"
import { Bars } from "./visuals/Bars"
import { getanimations } from './algorithms/mergesort';
import bubbanimations from './algorithms/bubblesort';
import quickanimation from './algorithms/quicksort';
import heapsortAnimations from './algorithms/heapsort';
import { insertionanim } from './algorithms/insertionsort';
import "./styles/sorting.css"
import { selectionsortanim } from './algorithms/selectionsort';
const Sortingvisualiser = () => {
    const [array, setarray] = useState([]);
    const [speed, setspeed] = useState(100);
    const [running, setrunning] = useState(false);
    const [highlight, sethighlight] = useState([]);

    const generatearray = () => {
        if (running) return;

        const arr = [];
        for (let i = 0; i < 30; i++) {
            arr.push(Math.floor(Math.random() * 200) + 10);
        }
        setarray(arr);
    }

    const startmergesort = async () => {
        if (running || array.length === 0) return;

        setrunning(true);

        const animations = getanimations([...array]);
        let arr = [...array];

        for (let step of animations) {
            if (step.type === 'compare') {
                sethighlight(step.indices);
            }
            else if (step.type === 'overwrite') {
                arr[step.index] = step.value;
                setarray([...arr]);
            }

            await new Promise(res => setTimeout(res, speed));
        }

        sethighlight([]);
        setrunning(false);
    }

    const startBubblesort = async () => {
        setrunning(true);
        const delay = (ms) => new Promise(res => setTimeout(res, ms));
        const animations = bubbanimations(array);
        for (let step of animations) {
            const [action] = step;
            if (action === "compare") {
                const [, i, j] = step;
                sethighlight([i, j]);
                await delay(speed);
            }
            else if (action === "swap") {
                const [, i, newvali, j, newvalj] = step;
                setarray(prev => {
                    const newarr = [...prev];
                    newarr[i] = newvali;
                    newarr[j] = newvalj;
                    return newarr;
                })
                await delay(speed);
            }
            else if (action === "uncompare") {
                sethighlight([]);
            }
        }
        setrunning(false);
    }

    const startQuicksort = async () => {
        setrunning(true);
        const delay = (ms) => new Promise(res => setTimeout(res, ms));
        const animations = quickanimation(array);
        for (let step of animations) {
            const [action] = step;
            if (action === "compare") {
                const [, i, pivotidx] = step;
                sethighlight([i, highlight]);
                await delay(speed);
            }
            else if (action === "pivot") {
                const [, pivotidx] = step;
                sethighlight([pivotidx]);
            }
            else if (action === "swap") {
                const [, i, newvali, j, newvalj] = step;
                setarray(prev => {
                    const arr = [...prev];
                    arr[i] = newvali;
                    arr[j] = newvalj;
                    return arr;
                })
                await delay(speed);
            }
            else if (action === "uncompare") {
                sethighlight([]);
            }
            else if (action === "pivot-done") {
                const [, pivotidx] = step;
                sethighlight([]);
                await delay(speed / 2);
            }
        }
        setrunning(false);
    }
    const startHeapSort = async () => {
        if (running || array.length === 0) return;

        setrunning(true);
        const animations = heapsortAnimations([...array]);
        const arr = [...array];

        const delay = (ms) => new Promise(res => setTimeout(res, ms));

        for (let step of animations) {
            const { type } = step;

            if (type === "current") {
                sethighlight([step.index]);
            }

            if (type === "compare") {
                sethighlight([step.index]);
            }

            if (type === "swap") {
                const { i, j } = step;
                [arr[i], arr[j]] = [arr[j], arr[i]];
                setarray([...arr]);
            }

            await delay(speed);
        }

        sethighlight([]);
        setrunning(false);
    };
const runinsertionsort = async () => {
    if (running || array.length === 0) return;
    setrunning(true);

    const delay = (ms) => new Promise(res => setTimeout(res, ms));
    const animations = insertionanim(array);

    for (let anim of animations) {

        if (anim.type === "current") {
            sethighlight([anim.index]);
        }

        else if (anim.type === "compare") {
            sethighlight([anim.index1, anim.index2]);
        }

        else if (anim.type === "set") {
            setarray(prev => {
                const newArr = [...prev];
                newArr[anim.index] = anim.value;
                return newArr;
            });
        }

        else if (anim.type === "clear") {
            sethighlight([]);
        }

        await delay(speed);
    }

    sethighlight([]);
    setrunning(false);
};
const runselectionsort = async () => {
    if (running || array.length === 0) return;
    setrunning(true);

    const animations = selectionsortanim(array);
    const delay = (ms) => new Promise(res => setTimeout(res, ms));

    let arr = [...array];

    for (let anim of animations) {

        if (anim.type === "current") {
            sethighlight([anim.index]);
        }

        else if (anim.type === "currentmin") {
            sethighlight([anim.index]);
        }

        else if (anim.type === "compare") {
            sethighlight([anim.index1, anim.index2]);
        }

        else if (anim.type === "swapht") {
            arr[anim.index] = anim.newht;
            setarray([...arr]);
        }

        await delay(speed);
    }

    sethighlight([]);
    setrunning(false);
};


  return (
        <div className='sorting-container'>
            <h2>Sorting Visualiser</h2>
            <Controls
                generatearray={generatearray}
                startMerge={startmergesort}
                speed={speed}
                setspeed={setspeed}
                startBubble={startBubblesort}
                startQuick={startQuicksort}
                startheap={startHeapSort}
                startinsertion={runinsertionsort}
                startselection={runselectionsort}
                running={running}
            />
            <Bars array={array} highlight={highlight} />
        </div>
    );

}

export default Sortingvisualiser;
