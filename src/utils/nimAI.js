export function calculateNimSum(heaps) {
  return heaps.reduce((xor, h) => xor ^ h, 0);
}

// AI cho Normal Nim
export function getBestMove(heaps) {
  const nimSum = calculateNimSum(heaps);

  if (nimSum === 0) {
    // Thua thế — lấy 1 viên từ đống lớn nhất
    const maxIdx = heaps.indexOf(Math.max(...heaps));
    return { heapIdx: maxIdx, removeCount: 1 };
  }

  for (let i = 0; i < heaps.length; i++) {
    const target = heaps[i] ^ nimSum;
    if (target < heaps[i]) {
      return { heapIdx: i, removeCount: heaps[i] - target };
    }
  }

  return { heapIdx: 0, removeCount: 1 };
}

// AI cho Misère Nim
// Chiến lược: giống Normal nhưng đảo ngược khi chỉ còn các đống size <= 1
export function getBestMoveMisere(heaps) {
  const nonEmpty = heaps.filter((h) => h > 0);
  const nimSum = calculateNimSum(heaps);

  // Nếu tất cả đống còn lại đều <= 1
  const allSingleOrEmpty = nonEmpty.every((h) => h <= 1);

  if (allSingleOrEmpty) {
    // Muốn để lại số lẻ đống có 1 viên → nếu hiện tại số đống lẻ thì lấy 1 đi
    // để đối thủ phải lấy viên cuối
    const countOnes = nonEmpty.length;
    if (countOnes % 2 === 1) {
      // Lấy 1 viên đi để còn số chẵn đống
      const idx = heaps.findIndex((h) => h > 0);
      return { heapIdx: idx, removeCount: 1 };
    } else {
      // Đang chẵn — bất kỳ nước nào cũng thua, lấy 1 đi
      const idx = heaps.findIndex((h) => h > 0);
      return { heapIdx: idx, removeCount: 1 };
    }
  }

  // Còn ít nhất 1 đống > 1 — dùng chiến lược Nim Sum như normal
  // nhưng đảo mục tiêu cuối: muốn nim-sum = 0 nhưng để lại số lẻ đống size 1
  if (nimSum === 0) {
    // Thua thế — lấy 1 viên từ đống lớn nhất
    const maxIdx = heaps.indexOf(Math.max(...heaps));
    return { heapIdx: maxIdx, removeCount: 1 };
  }

  for (let i = 0; i < heaps.length; i++) {
    const target = heaps[i] ^ nimSum;
    if (target < heaps[i]) {
      // Kiểm tra sau nước này có rơi vào trạng thái all-ones không
      const newHeaps = [...heaps];
      newHeaps[i] = target;
      const newNonEmpty = newHeaps.filter((h) => h > 0);
      const newAllSingle = newNonEmpty.every((h) => h <= 1);

      if (newAllSingle) {
        // Nếu rơi vào all-ones, muốn để lại số chẵn đống cho đối thủ
        // (để đối thủ bị kẹt lấy viên cuối)
        const countOnes = newNonEmpty.length;
        if (countOnes % 2 === 0) {
          // Tốt — đối thủ sẽ phải lấy viên cuối
          return { heapIdx: i, removeCount: heaps[i] - target };
        }
        // Không tốt — thử cách khác
        continue;
      }

      return { heapIdx: i, removeCount: heaps[i] - target };
    }
  }

  // Fallback
  const maxIdx = heaps.indexOf(Math.max(...heaps));
  return { heapIdx: maxIdx, removeCount: 1 };
}
