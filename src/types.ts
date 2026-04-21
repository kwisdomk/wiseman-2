export type NodeType = 'ACADEMIC' | 'EXECUTION' | 'CAREER' | 'PRACTICE' | 'SYSTEM';
export type Status = 'ACTIVE' | 'STALLED' | 'COMPLETED' | 'BLOCKED';

export interface WisemanNode {
  id: string;
  title: string;
  type: NodeType;
  status: Status;

  progress: number;

  urgency: number;
  decay: number;
  dependency: number;
  opportunity: number;
  momentum: number;

  score: number;

  lastTouched: string;
  deadline?: string | null;

  notes?: string | null;

  createdAt: string;
  updatedAt: string;
}
