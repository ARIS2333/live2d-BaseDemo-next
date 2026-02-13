'use client'; // 👈 THIS IS MANDATORY

import React, { useEffect, useRef, useCallback } from 'react';
import { useLive2d } from '@/hooks/useLive2d'; // Adjust import path aliases (@)
import { onScreenResize } from '@/utils/screenUtils';

interface Live2DCanvasProps {
  width?: string;
  height?: string;
  initialPosition?: { x: number; y: number };
  initialScale?: number;
}

// Keep your declare global interface here...
declare global {
  interface Window {
    PIXI: any;
    live2dManager: any;
    initializeLive2D: () => Promise<void>;
    setEmotion: (emotion: string) => void;
    playSimpleMotion: (motionType: string) => void;
    setMouthOpen: (value: number) => void;
    closeMouth: () => void;
    REACT_APP: boolean;
  }
}

const Live2DCanvas: React.FC<Live2DCanvasProps> = ({
  width = '100%',
  height = '100%',
  initialPosition = { x: 0, y: 0 },
  initialScale = 0.3
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const hasInitializedRef = useRef(false);
  
  const {
    position,
    scale,
    mouthOpen,
    isDragging,
    dragStart,
    setPosition,
    setScale,
    setIsDragging,
    setDragStart,
    handleZoom,
    playSimpleMotion
  } = useLive2d();

  // Helper to safely get model
  const getModel = useCallback(() => {
    if (typeof window !== 'undefined' && window.live2dManager && window.live2dManager.getCurrentModel()) {
      return window.live2dManager.getCurrentModel();
    }
    return null;
  }, []);

  useEffect(() => {
    // Safety check for Server Side Rendering
    if (typeof window === 'undefined') return;

    (window as any).REACT_APP = true;
    
    // START OF PASTED LOGIC
    if (canvasRef.current) canvasRef.current.id = 'live2d-canvas';
    if (containerRef.current) containerRef.current.id = 'live2d-container';

    const initializeLive2DHandler = async () => {
      // Ensure window.initializeLive2D exists (wait for scripts to load)
      if (!window.initializeLive2D) {
        // Simple retry mechanism if scripts aren't ready yet
        setTimeout(initializeLive2DHandler, 100);
        return;
      }

      if (!hasInitializedRef.current) {
        try {
          await new Promise(resolve => setTimeout(resolve, 100));
          await window.initializeLive2D();

          const containerWidth = containerRef.current?.clientWidth || window.innerWidth;
          const containerHeight = containerRef.current?.clientHeight || window.innerHeight;
          const containerCenter = { x: containerWidth / 2, y: containerHeight / 2 };

          setPosition(initialPosition);
          setScale(initialScale);

          const model = window.live2dManager?.getCurrentModel();
          if (model) {
            model.x = containerCenter.x + initialPosition.x;
            model.y = containerCenter.y + initialPosition.y;
            model.scale.set(initialScale);
          }

          hasInitializedRef.current = true;
        } catch (error) {
          console.error('Failed to initialize Live2D:', error);
        }
      }
    };

    initializeLive2DHandler();

    const removeResizeListener = onScreenResize(() => {
        // ... [Paste your existing resize logic] ...
        if (window.live2dManager && window.live2dManager.getPIXIApp) {
            const app = window.live2dManager.getPIXIApp();
            if (app && app.renderer && containerRef.current) {
              const containerWidth = containerRef.current.clientWidth;
              const containerHeight = containerRef.current.clientHeight;
              app.renderer.resize(containerWidth, containerHeight);
    
              if (position.x === initialPosition.x && position.y === initialPosition.y) {
                const screenCenter = { x: containerWidth / 2, y: containerHeight / 2 };
                const model = window.live2dManager.getCurrentModel();
                if (model) {
                  model.x = screenCenter.x + initialPosition.x;
                  model.y = screenCenter.y + initialPosition.y;
                }
              }
            }
          }
    });

    return () => {
      removeResizeListener();
    };
    // END OF PASTED LOGIC

  }, [position.x, position.y, setPosition, setScale, initialPosition, initialScale]);

    // Mouse event handlers for dragging
    const handleMouseDown = (e: React.MouseEvent) => {
        const model = getModel();
        if (!model) return;
    
        setIsDragging(true);
        const rect = containerRef.current?.getBoundingClientRect();
        if (rect) {
          setDragStart({
            x: e.clientX - rect.left - position.x,
            y: e.clientY - rect.top - position.y
          });
        }
      };
    
      const handleMouseMove = (e: React.MouseEvent) => {
        if (isDragging && containerRef.current) {
          const rect = containerRef.current.getBoundingClientRect();
          if (rect) {
            const newPosition = {
              x: e.clientX - rect.left - dragStart.x,
              y: e.clientY - rect.top - dragStart.y
            };
            setPosition(newPosition);
    
            const containerCenter = { x: rect.width / 2, y: rect.height / 2 };
            const model = getModel();
            if (model) {
              model.x = newPosition.x + containerCenter.x;
              model.y = newPosition.y + containerCenter.y;
            }
          }
        }
      };
    
      const handleMouseUp = () => {
        setIsDragging(false);
      };

    useEffect(() => {
        if (typeof window !== 'undefined' && window.setMouthOpen) {
          window.setMouthOpen(mouthOpen);
        }
      }, [mouthOpen]);
    
      useEffect(() => {
        const container = containerRef.current;
        if (!container) return;
    
        const handleWheelEvent = (e: WheelEvent) => {
          e.preventDefault();
          const scaleFactor = e.deltaY > 0 ? 0.9 : 1.1;
          handleZoom(scaleFactor);
          const model = getModel();
          if (model) {
            model.scale.set(scale); // Note: You need to access the state scale, might need a ref if closure issue occurs
          }
        };
    
        container.addEventListener('wheel', handleWheelEvent, { passive: false });
    
        return () => {
          container.removeEventListener('wheel', handleWheelEvent);
        };
      }, [scale, handleZoom, getModel]);


  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width,
        height,
        zIndex: 1,
        overflow: 'hidden'
      }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          cursor: isDragging ? 'grabbing' : 'grab'
        }}
      />
    </div>
  );
};

export default Live2DCanvas;