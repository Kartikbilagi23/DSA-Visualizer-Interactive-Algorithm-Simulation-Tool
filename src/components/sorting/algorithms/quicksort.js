export default function quickanimation(array) {
    const animations = [];
    const arr = [...array];
    quickSort(arr, 0, arr.length - 1, animations);
    return animations;
}

function quickSort(arr, low, high, animations) {
    if (low < high) {
        const pivotIdx = partition(arr, low, high, animations);
        quickSort(arr, low, pivotIdx - 1, animations);
        quickSort(arr, pivotIdx + 1, high, animations);
    }
}
//lumoto partition 
function partition(arr, low, high, animations) {
    const pivot = arr[high];
    animations.push(["pivot", high]);

    let i = low - 1;

    for (let j = low; j < high; j++) {
        animations.push(["compare", j, high]);

        if (arr[j] < pivot) {
            i++;

            animations.push(["swap", i, arr[i], j, arr[j]]);

            let temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }

        animations.push(["uncompare", j, high]);
    }

    animations.push(["swap", i + 1, arr[i + 1], high, arr[high]]);

    let temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;

    animations.push(["pivot-done", i + 1]);
    return i + 1;
}
