export default function heapsortAnimations(array) {
  const arr = [...array];
  const animations = [];

  const heapify = (n, i) => {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;

    animations.push({ type: "current", index: i });

if (left < n) {
  animations.push({ type: "compare", index1: i, index2: left });
  if (arr[left] > arr[largest]) largest = left;
}

if (right < n) {
  animations.push({ type: "compare", index1: i, index2: right });
  if (arr[right] > arr[largest]) largest = right;
}


    if (largest !== i) {
      animations.push({
        type: "swap",
        i,
        j: largest,
        values: [arr[i], arr[largest]],
      });

      [arr[i], arr[largest]] = [arr[largest], arr[i]];

      heapify(n, largest);
    }
  };

  let n = arr.length;

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(n, i);
  }

  for (let i = n - 1; i > 0; i--) {
    animations.push({
      type: "swap",
      i: 0,
      j: i,
      values: [arr[0], arr[i]],
    });

    [arr[0], arr[i]] = [arr[i], arr[0]];

    heapify(i, 0);
  }

  return animations;
}
