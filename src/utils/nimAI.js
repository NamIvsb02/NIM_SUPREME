export function calculateNimSum(heaps) {
  return heaps.reduce((xor, h) => xor ^ h, 0);
}

export function getBestMove(heaps) {
  const nimSum = calculateNimSum(heaps);

  if (nimSum === 0) {
    const maxIdx = heaps.indexOf(Math.max(...heaps));

    return {
      heapIdx: maxIdx,
      removeCount: 1,
    };
  }

  for (let i = 0; i < heaps.length; i++) {
    const target = heaps[i] ^ nimSum;

    if (target < heaps[i]) {
      return {
        heapIdx: i,
        removeCount: heaps[i] - target,
      };
    }
  }

  return {
    heapIdx: 0,
    removeCount: 1,
  };
}
