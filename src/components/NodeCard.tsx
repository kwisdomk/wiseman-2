import React from 'react';
import { WisemanNode } from '../types';
import { useWisemanStore } from '../store/useWisemanStore';
import { computeDrift } from '../engine/drift';
import { Play, CheckCircle, Clock } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function NodeCard({ node }: { node: WisemanNode, key?: React.Key }) {
  const { setSelectedNode } = useWisemanStore();
  const driftStatus = computeDrift(node.lastTouched);

  const driftColors = {
    ACTIVE: 'bg-green-100 text-green-700 border-green-200',
    AT_RISK: 'bg-orange-100 text-orange-700 border-orange-200',
    STALLED: 'bg-red-100 text-red-700 border-red-200'
  };

  const statusIcons = {
    ACTIVE: <Play className="w-4 h-4 ml-1" />,
    COMPLETED: <CheckCircle className="w-4 h-4 ml-1" />,
    BLOCKED: <Clock className="w-4 h-4 ml-1" />,
    STALLED: <Clock className="w-4 h-4 ml-1" /> // Defaulting to clock for stalled too
  }

  return (
    <div 
      className="border border-gray-200 bg-white p-4 rounded-xl shadow-sm hover:shadow-md hover:border-blue-300 transition-all cursor-pointer group"
      onClick={() => setSelectedNode(node)}
    >
      <div className="flex justify-between items-start mb-2">
        <h2 className="font-semibold text-lg text-gray-900 group-hover:text-blue-600 transition-colors">{node.title}</h2>
        <span className={cn('text-xs px-2 py-1 rounded-full font-medium border uppercase', driftColors[driftStatus as keyof typeof driftColors])}>
          {driftStatus}
        </span>
      </div>

      <div className="flex items-center space-x-3 text-xs text-gray-500 mb-4">
        <span className="bg-gray-100 px-2 py-1 rounded text-gray-700 font-mono tracking-wider border border-gray-200">
          {node.type}
        </span>
        <span className="flex items-center">
          Status: {node.status} {statusIcons[node.status] || null}
        </span>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-gray-500">Score</span>
            <span className="text-gray-900 font-mono font-medium">{node.score.toFixed(2)}</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
            <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${Math.min(100, Math.max(0, (node.score / 100) * 100))}%` }}></div>
          </div>
        </div>
        
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-gray-500">Progress</span>
            <span className="text-gray-900 font-mono font-medium">{node.progress}%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
            <div className="bg-green-500 h-1.5 rounded-full" style={{ width: `${node.progress}%` }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}
