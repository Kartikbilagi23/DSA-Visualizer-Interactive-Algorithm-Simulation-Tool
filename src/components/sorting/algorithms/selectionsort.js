export function selectionsortanim(array){
    const animations = [];
    let arr = [...array];
    const n = arr.length;

    for (let i = 0; i < n - 1; i++) {

        let miniidx = i;
        animations.push({ type:"current", index:i });

        for (let j = i + 1; j < n; j++) {

            animations.push({
                type:"compare",
                index1: miniidx,
                index2: j
            });

            if (arr[j] < arr[miniidx]) {
                miniidx = j;
                animations.push({
                    type:"currentmin",
                    index: miniidx
                });
            }
        }

        if (miniidx !== i) {
            [arr[i], arr[miniidx]] = [arr[miniidx], arr[i]];

            animations.push({
                type:"swapht",
                index: i,
                newht: arr[i]
            });

            animations.push({
                type:"swapht",
                index: miniidx,
                newht: arr[miniidx]
            });
        }
    }

    return animations;
}
