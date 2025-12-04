export function insertionanim(array) {
    const animations = [];
    let arr = [...array];

    for (let i = 1; i < arr.length; i++) {
        let key = arr[i];
        let j = i - 1;

        animations.push({ type: "current", index: i });

        while (j >= 0 && arr[j] > key) {

            animations.push({
                type: "compare",
                index1: j,
                index2: j + 1,
            });

            arr[j + 1] = arr[j];

            animations.push({
                type: "set",
                index: j + 1,
                value: arr[j],  
            });

            j--;
        }

        animations.push({
            type: "compare",
            index1: j + 1,
            index2: i,
        });

        arr[j + 1] = key;

        animations.push({
            type: "set",
            index: j + 1,
            value: key,
        });

        animations.push({ type: "clear" });
    }

    return animations;
}
