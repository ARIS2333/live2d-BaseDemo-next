'use client';

import React from 'react';
import Live2DCanvas from './Live2DCanvas';
import { useLive2DStore } from '@/store/live2dStore';
import { useLive2d } from '@/hooks/useLive2d';
import { Smile, RefreshCw, Zap } from 'lucide-react';

interface Live2DSidebarProps {
  initialPosition?: { x: number; y: number };
  initialScale?: number;
}

const Live2DSidebar: React.FC<Live2DSidebarProps> = ({
  initialPosition = { x: 100, y: 300 },
  initialScale = 0.15
}) => {
  const { resetAll, setPosition, setScale } = useLive2DStore();
  const { expressions, simpleMotions, handleSetExpression, handlePlaySimpleMotion } = useLive2d();

  const handleReset = () => {
    resetAll();
    setPosition(initialPosition);
    setScale(initialScale);

    // Legacy support for immediate update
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
    <div className="flex flex-row w-250 h-175 bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
      
      {/* LEFT: Canvas Area */}
      <div className="flex-1 relative bg-linear-to-b from-gray-50 to-white overflow-hidden">
        <Live2DCanvas
          width="100%"
          height="100%"
          initialPosition={initialPosition}
          initialScale={initialScale}
        />
        <div className="absolute bottom-4 left-4 text-xs text-gray-400 pointer-events-none select-none">
          Drag to move • Scroll to zoom
        </div>
      </div>

      {/* RIGHT: Controls */}
      <div className="w-80 bg-white border-l border-gray-100 flex flex-col z-20">
        
        {/* Header */}
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-800">Live2D Control</h2>
          <p className="text-xs text-gray-400 mt-1">Interactive Model Demo</p>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 flex-1 overflow-y-auto flex flex-col gap-6">
          
          <button
            onClick={handleReset}
            className="w-full py-3 px-4 bg-white border border-gray-200 hover:border-blue-400 text-gray-600 hover:text-blue-600 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md flex items-center justify-center gap-2 font-medium group"
          >
            <RefreshCw size={18} className="group-hover:rotate-180 transition-transform duration-500" />
            Reset State
          </button>

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider">
              <Smile size={14} />
              <span>Expressions</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {expressions.map((exp) => (
                <button
                  key={exp.name}
                  onClick={() => handleSetExpression(exp.name)}
                  className="px-2 py-3 text-xs font-medium text-gray-600 bg-gray-50 hover:bg-blue-50 hover:text-blue-700 rounded-lg border border-transparent hover:border-blue-200 transition-all active:scale-95 text-center"
                >
                  {exp.label.replace(/[\u{1F600}-\u{1F64F}]/gu, '').trim()}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider">
              <Zap size={14} />
              <span>Simple Motions</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {simpleMotions.map((motion) => (
                <button
                  key={motion.name}
                  onClick={() => handlePlaySimpleMotion(motion.name)}
                  className="px-2 py-3 text-xs font-medium text-gray-600 bg-gray-50 hover:bg-purple-50 hover:text-purple-700 rounded-lg border border-transparent hover:border-purple-200 transition-all active:scale-95 text-center"
                >
                  {motion.label.replace(/[\u{1F600}-\u{1F64F}]/gu, '').trim()}
                </button>
              ))}
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <div className="p-4 border-t border-gray-50 text-center">
            <span className="text-[10px] text-gray-300">Powered by Cubism 4</span>
        </div>
      </div>
    </div>
  );
};

export default Live2DSidebar;