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
    setEmotion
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
    { name: 'HeartEyes_01', label: '😍 心心眼' },
    { name: 'StarEyes_01', label: '🤩 星星眼' },
    { name: 'SwirlyEyes_01', label: '😵 圈圈眼' },
    { name: 'ChickenEyes_01', label: '🐔 鸡爪眼' },
    { name: 'Angry_01', label: '😠 生气' },
    { name: 'Sad_01_01', label: '😢 悲伤' },
    { name: 'CatEars_01', label: '🐱 猫耳开关' },
    { name: 'BunHair_01', label: '👧 丸子头' },
    { name: 'Mic_01', label: '🎤 麦克风' },
    { name: 'WhiteStockings_01', label: '🧦 白丝开关' },
    { name: 'Collar_01', label: '👔 衣领开关' },
    { name: 'Reset_01', label: '🔄 重置表情' },
  ];

  const handleMouthChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    setMouthOpen(value);
  };

  const handleSetMotion = (motionName: string) => {
    setEmotion(motionName); // Using setEmotion for motions too, since it's the available function
  };

  const handleSetExpression = (expressionName: string) => {
    setEmotion("Reset_01");
    setTimeout(() => {
      setEmotion(expressionName);
    }, 50);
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

    // Dragging actions
    setIsDragging,
    setDragStart,
    handleStartDrag,
    handleStopDrag,
    handleSetDragStart,

    // Other actions
    motions,
    expressions,
    handleMouthChange,
    handleSetMotion,
    handleSetExpression,
    handleZoom
  };
};