import React from 'react';
import { useWisemanStore } from '../store/useWisemanStore';
import { generateNudge } from '../engine/nudge';
import { AlertCircle, Target } from 'lucide-react';

export default function NudgePanel() {
  const { nodes, setSelectedNode } = useWisemanStore();
  
  if (!nodes || nodes.length === 0) return null;

  const nudge = generateNudge(nodes);
  
  if (!nudge) return null;

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6 shadow-sm flex items-start gap-4">
      <div className="bg-blue-100 text-blue-600 p-2 rounded-lg shrink-0 mt-1">
        <Target className="w-5 h-5" />
      </div>
      <div className="flex-1">
        <h3 className="text-blue-800 font-semibold mb-1 flex items-center gap-2">
          System Nudge
          <span className="bg-blue-100 text-blue-700 text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border border-blue-200">
            Priority Action
          </span>
        </h3>
        <p className="text-gray-900 font-medium text-lg mb-1">{nudge.action}</p>
        <p className="text-blue-600/80 text-sm flex items-center gap-1">
          <AlertCircle className="w-3.5 h-3.5" />
          {nudge.reason}
        </p>
      </div>
      <button 
        onClick={() => {
          const node = nodes.find(n => n.id === nudge.nodeId);
          if (node) setSelectedNode(node);
        }}
        className="shrink-0 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium tracking-wide transition-colors text-sm"
      >
        Focus
      </button>
    </div>
  );
}
