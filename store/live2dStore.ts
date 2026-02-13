import { create } from 'zustand';

interface Live2DState {
  // Display parameters
  position: { x: number; y: number };
  scale: number;
  mouthOpen: number;
  
  // Control states
  isDragging: boolean;
  dragStart: { x: number; y: number };

  // Actions for position (for dragging)
  setPosition: (position: { x: number; y: number }) => void;

  // Actions for scale (for zooming)
  setScale: (scale: number) => void;

  // Actions for mouth
  setMouthOpen: (value: number) => void;
  closeMouth: () => void;
  
  // Actions for dragging
  setIsDragging: (isDragging: boolean) => void;
  setDragStart: (dragStart: { x: number; y: number }) => void;
  
  // Reset (excluding position and scale which are now fixed by initial parameters)
  resetAll: () => void;
  
  // Expression function
  setEmotion: (emotion: string) => void;
  
  // Simple motion function
  playSimpleMotion: (motionType: string) => void;
}

// Default values for position and scale
const DEFAULT_POSITION = { x: 0, y: 0 };
const DEFAULT_SCALE = 1;

export const useLive2DStore = create<Live2DState>((set) => ({
  // Initial state
  position: DEFAULT_POSITION,
  scale: DEFAULT_SCALE,
  mouthOpen: 0,
  isDragging: false,
  dragStart: { x: 0, y: 0 },

  // Position action (for dragging)
  setPosition: (position) => set({ position }),

  // Scale action (for zooming)
  setScale: (scale) => set({ scale }),

  // Mouth actions
  setMouthOpen: (value) => set({ mouthOpen: Math.max(0, Math.min(1, value)) }),
  closeMouth: () => set({ mouthOpen: 0 }),

  // Dragging actions
  setIsDragging: (isDragging) => set({ isDragging }),
  setDragStart: (dragStart) => set({ dragStart }),

  // Reset all (excluding position and scale since they're now fixed by initial parameters)
  resetAll: () => set({
    mouthOpen: 0,
    isDragging: false,
    dragStart: { x: 0, y: 0 }
  }),

  // Expression function - this will be implemented in the Live2DCanvas component
  setEmotion: (emotion: string) => {
    if (typeof window !== 'undefined' && window.setEmotion) {
      try {
        window.setEmotion(emotion);
      } catch (error) {
        console.error('Error setting emotion:', error);
      }
    } else {
      console.warn('setEmotion function not available');
    }
  },
  
  // Simple motion function
  playSimpleMotion: (motionType: string) => {
    if (typeof window !== 'undefined' && window.playSimpleMotion) {
      try {
        window.playSimpleMotion(motionType);
      } catch (error) {
        console.error('Error playing simple motion:', error);
      }
    } else {
      console.warn('playSimpleMotion function not available');
    }
  }
}));