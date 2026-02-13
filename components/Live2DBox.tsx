'use client';
import Live2DCanvas from './Live2DCanvas';
import { useLive2d } from '../hooks/useLive2d';
import { RefreshCw, Smile, Zap } from 'lucide-react';

export default function Live2DBox() {
  const { expressions, simpleMotions, handleSetExpression, handlePlaySimpleMotion, setPosition, setScale, resetAll } = useLive2d();

  const handleReset = () => {
    resetAll();
    setPosition({ x: 95, y: 369 }); // 复刻初始坐标
    setScale(0.23);               // 复刻初始缩放
  };

  return (
    <div className="flex flex-col w-80 h-175 bg-white rounded-3xl shadow-2xl overflow-hidden border border-green-200">
      {/* 模型区 */}
      <div className="flex-1 relative bg-linear-to-b from-green-50 to-white">
        <Live2DCanvas />
      </div>

      {/* 控制区 */}
      <div className="p-4 bg-white border-t border-green-100 flex flex-col gap-4">
        <button
          onClick={handleReset}
          className="w-full py-2.5 bg-green-500 hover:bg-green-600 text-white rounded-xl transition-all shadow-md flex items-center justify-center gap-2 text-sm font-bold"
        >
          <RefreshCw size={16} />
          Reset Position
        </button>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">
            <Smile size={12} />
            Expressions
          </div>
          <div className="grid grid-cols-2 gap-2">
            {expressions.map((exp) => (
              <button
                key={exp.name}
                onClick={() => handleSetExpression(exp.name)}
                className="py-2 text-xs font-medium text-gray-600 bg-gray-50 hover:bg-green-50 hover:text-green-700 hover:border-green-200 border border-transparent rounded-lg transition-all"
              >
                {exp.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">
            <Zap size={12} />
            Simple Motions
          </div>
          <div className="grid grid-cols-2 gap-2">
            {simpleMotions.map((motion) => (
              <button
                key={motion.name}
                onClick={() => handlePlaySimpleMotion(motion.name)}
                className="py-2 text-xs font-medium text-gray-600 bg-gray-50 hover:bg-purple-50 hover:text-purple-700 hover:border-purple-200 border border-transparent rounded-lg transition-all"
              >
                {motion.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}