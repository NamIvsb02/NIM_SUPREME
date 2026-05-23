export const rules = [
  {
    id: 1,
    title: "Set the Stage",
    description: "The game begins with several heaps of items (stones, tokens, or digital pieces) arranged in any configuration.",
  },
  {
    id: 2,
    title: "The Move",
    description: "On your turn, you must remove at least one item from exactly one heap. You may take as many items as you wish from that single heap.",
  },
  {
    id: 3,
    title: "Winning Condition",
    description: "There are two variations: In Normal Play, the person who takes the last item wins. In Misère Play, you try to force your opponent to take the last item.",
  },
];

export const proTip =
  'The game is solved using "Nim-sum" (XOR of all heap sizes). If Nim-sum = 0 at the start of your turn, the position is losing with optimal play — adjust your strategy accordingly.';
