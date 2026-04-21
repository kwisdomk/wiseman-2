import { create } from 'zustand';
import { WisemanNode } from '../types';

interface WisemanStore {
  selectedNode: WisemanNode | null;
  setSelectedNode: (node: WisemanNode | null) => void;
  nodes: WisemanNode[];
  setNodes: (nodes: WisemanNode[]) => void;
  fetchNodes: () => Promise<void>;
}

export const useWisemanStore = create<WisemanStore>((set) => ({
  selectedNode: null,
  setSelectedNode: (node) => set({ selectedNode: node }),
  nodes: [],
  setNodes: (nodes) => set({ nodes }),
  fetchNodes: async () => {
    try {
      const res = await fetch('/api/nodes');
      const data = await res.json();
      set({ nodes: data });
    } catch (err) {
      console.error('Failed to fetch nodes', err);
    }
  }
}));
