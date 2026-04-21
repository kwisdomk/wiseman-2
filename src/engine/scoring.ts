import { WisemanNode } from '../types';

export function computeScore(node: Partial<WisemanNode>) {
  const urgency = node.urgency || 0;
  const decay = node.decay || 0;
  const dependency = node.dependency || 0;
  const opportunity = node.opportunity || 0;
  const momentum = node.momentum || 0;

  return (
    urgency * 0.35 +
    decay * 0.25 +
    dependency * 0.15 +
    opportunity * 0.15 +
    momentum * 0.10
  );
}
