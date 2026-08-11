export function calculateNimSum(heaps) {
  return heaps.reduce((xor, h) => xor ^ h, 0);
}

function randomValidMove(heaps) {
  const validIdx = heaps.map((h, i) => i).filter((i) => heaps[i] > 0);
  const heapIdx = validIdx[Math.floor(Math.random() * validIdx.length)];
  const removeCount = 1 + Math.floor(Math.random() * heaps[heapIdx]);
  return { heapIdx, removeCount };
}

// AI cho Normal Nim (chơi tối ưu tuyệt đối — dùng cho difficulty "grandmaster")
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

// AI cho Misère Nim (chơi tối ưu tuyệt đối)
export function getBestMoveMisere(heaps) {
  const nonEmpty = heaps.filter((h) => h > 0);
  const nimSum = calculateNimSum(heaps);

  // Nếu tất cả đống còn lại đều <= 1
  const allSingleOrEmpty = nonEmpty.every((h) => h <= 1);

  if (allSingleOrEmpty) {
    // Muốn để lại số lẻ đống có 1 viên → nếu hiện tại số đống lẻ thì lấy 1 đi
    // để đối thủ phải lấy viên cuối
    const idx = heaps.findIndex((h) => h > 0);
    return { heapIdx: idx, removeCount: 1 };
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
        // Không tốt cho nước này — thử heap khác
        continue;
      }

      return { heapIdx: i, removeCount: heaps[i] - target };
    }
  }

  // Fallback — không heap nào cho nim-sum=0 mà tránh được all-ones-lẻ.
  // Xảy ra khi vị trí hiện tại đã là thế thua (đối thủ chơi đúng từ đầu):
  // không có nước nào cứu được nữa, đơn giản lấy 1 viên từ đống lớn nhất.
  const maxIdx = heaps.indexOf(Math.max(...heaps));
  return { heapIdx: maxIdx, removeCount: 1 };
}

/**
 * Wrapper theo difficulty. "grandmaster" = luôn chơi tối ưu.
 * "casual" = có xác suất (35%) đi ngẫu nhiên thay vì nước tối ưu,
 * để người chơi bình thường có cơ hội thắng.
 */
export function getAIMove(heaps, { variant = "normal", difficulty = "grandmaster" } = {}) {
  const optimal = variant === "misere" ? getBestMoveMisere(heaps) : getBestMove(heaps);

  if (difficulty === "casual" && Math.random() < 0.35) {
    return randomValidMove(heaps);
  }

  return optimal;
}
