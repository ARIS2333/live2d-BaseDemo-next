import { useCallback } from 'react';
import type { ChangeEvent } from 'react';
import { useLive2DStore } from '@/store/live2dStore';

interface Motion {
  name: string;
  label: string;
}

interface Expression {
  name: string;
  label: string;
}

export const useLive2d = () => {
  const {
    position,
    scale,
    mouthOpen,
    isDragging,
    dragStart,
    setPosition,
    setScale,
    setMouthOpen,
    closeMouth,
    setIsDragging,
    setDragStart,
    setEmotion,
    resetAll // 👈 1. Get this from the store
  } = useLive2DStore();

  // Motions based on Murasame.model3.json
  const motions: Motion[] = [
    { name: 'neutral', label: '😐 Neutral' },
    { name: 'happy', label: '😊 Happy' },
    { name: 'angry', label: '😠 Angry' },
    { name: 'Tapleg', label: '👋 Tap Leg' },
  ];

  // Expressions based on Murasame.model3.json
  const expressions: Expression[] = [
    { name: 'HeartEyes_01', label: '😍 Heart Eyes' },
    { name: 'StarEyes_01', label: '🤩 Star Eyes' },
    { name: 'SwirlyEyes_01', label: '😵 Swirly Eyes' },
    { name: 'ChickenEyes_01', label: '🐔 Chicken Eyes' },
    { name: 'Angry_01', label: '😠 Angry' },
    { name: 'Sad_01_01', label: '😢 Sad' },
    { name: 'CatEars_01', label: '🐱 Cat Ears' },
    { name: 'BunHair_01', label: '👧 Bun Hair' },
    { name: 'Mic_01', label: '🎤 Mic' },
    { name: 'WhiteStockings_01', label: '🧦 Stockings' },
    { name: 'Collar_01', label: '👔 Collar' },
    { name: 'Reset_01', label: '🔄 Reset Face' },
  ];
  
  // Simple motions
  const simpleMotions = [
    { name: 'happy', label: '😊 Happy Motion' },
    { name: 'sad', label: '😢 Sad Motion' },
    { name: 'angry', label: '😠 Angry Motion' },
    { name: 'surprised', label: '😲 Surprised Motion' },
    { name: 'neutral', label: '😐 Neutral Motion' },
  ];

  const handleMouthChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    setMouthOpen(value);
  };

  const handleSetMotion = (motionName: string) => {
    setEmotion(motionName);
  };

  const handleSetExpression = (expressionName: string) => {
    setEmotion("Reset_01");
    setTimeout(() => {
      setEmotion(expressionName);
    }, 50);
  };

  const handlePlaySimpleMotion = (motionType: string) => {
    playSimpleMotion(motionType);
  };

  // Dragging functionality
  const handleStartDrag = useCallback(() => {
    setIsDragging(true);
  }, [setIsDragging]);

  const handleStopDrag = useCallback(() => {
    setIsDragging(false);
  }, [setIsDragging]);

  const handleSetDragStart = useCallback((x: number, y: number) => {
    setDragStart({ x, y });
  }, [setDragStart]);

  // Zoom functionality
  const handleZoom = useCallback((scaleFactor: number) => {
    const newScale = Math.max(0.1, Math.min(3, scale * scaleFactor));
    setScale(newScale);
  }, [scale, setScale]);

  return {
    // State
    position,
    scale,
    mouthOpen,
    isDragging,
    dragStart,

    // Basic actions
    setPosition,
    setScale,
    setMouthOpen,
    closeMouth,
    resetAll,

    // Dragging actions
    setIsDragging,
    setDragStart,
    handleStartDrag,
    handleStopDrag,
    handleSetDragStart,

    // Other actions
    motions,
    expressions,
    simpleMotions,
    handleMouthChange,
    handleSetMotion,
    handleSetExpression,
    handlePlaySimpleMotion,
    handleZoom
  };
};