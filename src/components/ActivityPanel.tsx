import React, { useState } from 'react';
import { useWisemanStore } from '../store/useWisemanStore';
import { X, Check } from 'lucide-react';

export default function ActivityPanel() {
  const { selectedNode, setSelectedNode, fetchNodes } = useWisemanStore();
  const [loading, setLoading] = useState(false);

  if (!selectedNode) return null;

  const handleAction = async (action: string) => {
    setLoading(true);
    try {
      const now = new Date().toISOString();
      let updates: any = { lastTouched: now };
      
      if (action === 'COMPLETED') {
        updates.status = 'COMPLETED';
        updates.progress = 100;
        updates.momentum = 5;
      } else if (action === 'WORKED_ON') {
        updates.progress = Math.min(100, selectedNode.progress + 15);
        updates.momentum = Math.min(5, selectedNode.momentum + 1);
        updates.status = 'ACTIVE';
      }

      await fetch('/api/nodes/' + selectedNode.id, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });

      await fetchNodes();
      setSelectedNode(null);

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
       <div className="bg-white border border-gray-200 shadow-xl rounded-2xl w-full max-w-sm overflow-hidden p-5 text-center">
         <h2 className="text-xl font-bold text-gray-900 mb-2">{selectedNode.title}</h2>
         <p className="text-gray-500 text-sm mb-6">What did you do?</p>
         
         <div className="space-y-3">
           <button 
             onClick={() => handleAction('WORKED_ON')}
             disabled={loading}
             className="w-full bg-gray-100 hover:bg-gray-200 text-gray-900 py-3 rounded-xl font-medium transition-colors border border-gray-200"
           >
             Worked on it (Progress)
           </button>
           <button 
             onClick={() => handleAction('COMPLETED')}
             disabled={loading}
             className="w-full bg-green-600 hover:bg-green-500 text-white py-3 rounded-xl font-medium transition-colors flex justify-center items-center gap-2"
           >
             <Check className="w-5 h-5" />
             Completed
           </button>
           <button 
             onClick={() => setSelectedNode(null)}
             disabled={loading}
             className="w-full text-gray-500 hover:text-gray-800 py-2 mt-2 transition-colors"
           >
             Cancel
           </button>
         </div>
       </div>
    </div>
  );
}
