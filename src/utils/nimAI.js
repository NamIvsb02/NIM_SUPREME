export function calculateNimSum(heaps) {
  return heaps.reduce((xor, h) => xor ^ h, 0);
}

// AI cho Normal Nim — đúng theo mã giả mục 3.3.1
export function getBestMove(heaps) {
  const S = calculateNimSum(heaps);

  if (S === 0) {
    // Trạng thái thua — lấy 1 viên từ đống không rỗng đầu tiên
    for (let i = 0; i < heaps.length; i++) {
      if (heaps[i] > 0) {
        return { heapIdx: i, removeCount: 1 };
      }
    }
    return { heapIdx: 0, removeCount: 0 };
  }

  // Trạng thái thắng
  for (let i = 0; i < heaps.length; i++) {
    const T = heaps[i] ^ S;
    if (T < heaps[i]) {
      const rc = heaps[i] - T;
      return { heapIdx: i, removeCount: rc };
    }
  }

  return { heapIdx: 0, removeCount: 1 };
}

// AI cho Misère Nim — đúng theo mã giả mục 3.3.2 (thay hoàn toàn logic cũ, tối ưu tuyệt đối)
export function getBestMoveMisere(heaps) {
  const countG1 = heaps.filter((h) => h > 1).length;

  if (countG1 > 1) {
    // Trường hợp 1 — còn ≥2 đống >1 viên: chơi như Nim chuẩn
    return getBestMove(heaps);
  }

  if (countG1 === 1) {
    // Trường hợp 2 — chỉ còn đúng 1 đống >1 viên
    const k = heaps.filter((h) => h === 1).length;
    const targetIdx = heaps.findIndex((h) => h > 1);
    let rc;
    if (k % 2 === 0) {
      rc = heaps[targetIdx] - 1; // chừa lại 1 viên để số đống-1-viên thành số lẻ
    } else {
      rc = heaps[targetIdx]; // bốc hết đống đó
    }
    return { heapIdx: targetIdx, removeCount: rc };
  }

  // Trường hợp 3 — countG1 = 0, mọi đống chỉ còn 0 hoặc 1 viên
  for (let i = 0; i < heaps.length; i++) {
    if (heaps[i] > 0) {
      return { heapIdx: i, removeCount: 1 };
    }
  }
  return { heapIdx: 0, removeCount: 0 };
}

/**
 * Wrapper theo difficulty. "grandmaster" = luôn chơi tối ưu.
 * "casual" = có xác suất (35%) đi ngẫu nhiên thay vì nước tối ưu.
 */
function randomValidMove(heaps) {
  const validIdx = heaps.map((h, i) => i).filter((i) => heaps[i] > 0);
  const heapIdx = validIdx[Math.floor(Math.random() * validIdx.length)];
  const removeCount = 1 + Math.floor(Math.random() * heaps[heapIdx]);
  return { heapIdx, removeCount };
}

export function getAIMove(heaps, { variant = "normal", difficulty = "grandmaster" } = {}) {
  const optimal = variant === "misere" ? getBestMoveMisere(heaps) : getBestMove(heaps);

  if (difficulty === "casual" && Math.random() < 0.35) {
    return randomValidMove(heaps);
  }

  return optimal;
}
