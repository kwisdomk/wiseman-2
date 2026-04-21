import React, { useEffect, useState } from 'react';
import { useWisemanStore } from './store/useWisemanStore';
import NodeCard from './components/NodeCard';
import AddNode from './components/AddNode';
import NudgePanel from './components/NudgePanel';
import ActivityPanel from './components/ActivityPanel';
import { Plus, BrainCircuit } from 'lucide-react';

export default function App() {
  const { nodes, fetchNodes } = useWisemanStore();
  const [showAdd, setShowAdd] = useState(false);

  useEffect(() => {
    fetchNodes();
  }, [fetchNodes]);

  const activeNodes = nodes.filter(n => n.status !== 'COMPLETED');
  const completedNodes = nodes.filter(n => n.status === 'COMPLETED');

  return (
    <div className="min-h-screen max-w-5xl mx-auto p-4 md:p-8">
      <header className="flex justify-between items-center mb-8 border-b border-gray-200 pb-6">
        <div className="flex items-center gap-3">
          <div className="bg-gray-900 p-2 rounded-xl">
            <BrainCircuit className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">WISEMAN MIRROR</h1>
            <p className="text-gray-500 text-sm font-mono tracking-wider">SYSTEM ACTIVE • GRAPH LAYER V1</p>
          </div>
        </div>
        
        <button 
          onClick={() => setShowAdd(true)}
          className="bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Add Node
        </button>
      </header>

      <NudgePanel />

      <div className="mb-10">
        <h2 className="text-lg font-medium mb-4 text-gray-600 flex items-center">
          Active Graph <span className="ml-3 bg-gray-200 text-gray-700 px-2 py-0.5 rounded text-xs">{activeNodes.length}</span>
        </h2>
        
        {activeNodes.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-gray-300 rounded-2xl bg-white/50">
            <p className="text-gray-500 mb-2">No active nodes in the system.</p>
            <button 
              onClick={() => setShowAdd(true)}
              className="text-blue-600 hover:text-blue-500 font-medium"
            >
              Initialize your first node →
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeNodes.sort((a, b) => b.score - a.score).map((node) => (
              <NodeCard key={node.id} node={node} />
            ))}
          </div>
        )}
      </div>

      {completedNodes.length > 0 && (
        <div className="opacity-70">
          <h2 className="text-lg font-medium mb-4 text-gray-500">Archive</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {completedNodes.map((node) => (
              <NodeCard key={node.id} node={node} />
            ))}
          </div>
        </div>
      )}

      {showAdd && <AddNode onClose={() => setShowAdd(false)} />}
      <ActivityPanel />
    </div>
  );
}
