import { WisemanNode } from '../types';

export function generateNudge(nodes: WisemanNode[]) {
  if (!nodes || nodes.length === 0) return null;

  const sorted = [...nodes].sort((a, b) => b.score - a.score);
  const top = sorted[0];

  if (!top) return null;

  return {
    action: `Work on: ${top.title}`,
    reason: `Highest priority score (${top.score.toFixed(2)})`,
    nodeId: top.id,
  };
}
