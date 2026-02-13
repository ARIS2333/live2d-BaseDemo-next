'use client';

import React from 'react';
import Live2DCanvas from './Live2DCanvas';
import { useLive2DStore } from '@/store/live2dStore';
import { useLive2d } from '@/hooks/useLive2d'; // ✅ Import the hook
import { Smile, RefreshCw } from 'lucide-react'; // ✅ Import icons

interface Live2DSidebarProps {
  initialPosition?: { x: number; y: number };
  initialScale?: number;
}

const Live2DSidebar: React.FC<Live2DSidebarProps> = ({
  initialPosition = { x: 95, y: 369 },
  initialScale = 0.23
}) => {
  const { resetAll, setPosition, setScale } = useLive2DStore();
  
  // ✅ Get expressions and the handler from your existing hook
  const { expressions, handleSetExpression } = useLive2d();

  const handleReset = () => {
    resetAll();
    setPosition(initialPosition);
    setScale(initialScale);

    // Direct manipulation for immediate update (Legacy support)
    // @ts-ignore
    if (window.live2dManager && window.live2dManager.getCurrentModel) {
      // @ts-ignore
      const model = window.live2dManager.getCurrentModel();
      if (model) {
        const canvas = document.getElementById('live2d-canvas');
        if (canvas && canvas.parentElement) {
          const containerRect = canvas.parentElement.getBoundingClientRect();
          const centerX = containerRect.width / 2;
          const centerY = containerRect.height / 2;

          model.x = centerX + initialPosition.x;
          model.y = centerY + initialPosition.y;
          model.scale.set(initialScale);
        }
      }
    }
  };

  return (
    <div className="w-72 border-l border-gray-200 bg-white z-20 flex flex-col h-full shadow-xl shrink-0">
      
      {/* 1. Canvas Container (Top Section) */}
      <div className="flex-1 relative bg-gradient-to-b from-gray-50 to-white overflow-hidden">
        <Live2DCanvas
          width="100%"
          height="100%"
          initialPosition={initialPosition}
          initialScale={initialScale}
        />
      </div>

      {/* 2. Controls Container (Bottom Section) */}
      <div className="p-4 bg-white border-t border-gray-100 flex flex-col gap-4">
        
        {/* Reset Button */}
        <button
          onClick={handleReset}
          className="w-full py-2.5 px-4 bg-white border border-gray-200 hover:border-green-400 text-gray-700 hover:text-green-600 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md flex items-center justify-center gap-2 font-medium text-sm group"
        >
          <RefreshCw size={16} className="group-hover:rotate-180 transition-transform duration-500" />
          Reset Position
        </button>

        {/* Divider */}
        <div className="h-px bg-gray-100 w-full" />

        {/* Expressions Grid */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider">
            <Smile size={14} />
            <span>Expressions</span>
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            {expressions.map((exp) => (
              <button
                key={exp.name}
                onClick={() => handleSetExpression(exp.name)}
                className="px-3 py-2 text-xs font-medium text-gray-600 bg-gray-50 hover:bg-green-50 hover:text-green-700 rounded-lg border border-transparent hover:border-green-200 transition-all active:scale-95"
              >
                {exp.label.replace(/[\u{1F600}-\u{1F64F}]/gu, '').trim()} {/* Strip emoji for cleaner UI, optional */}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Live2DSidebar;