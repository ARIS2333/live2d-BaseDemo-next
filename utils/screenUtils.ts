/**
 * Screen utility functions for Live2D model positioning
 * These functions help automatically center and position the Live2D model on screen
 */

/**
 * Add a screen resize listener that calls the provided callback
 * @param callback Function to call when the screen is resized
 * @returns Function to remove the resize listener
 */
export function onScreenResize(callback: () => void): () => void {
  const handleResize = () => {
    callback();
  };
  
  window.addEventListener('resize', handleResize);
  
  // Return function to remove the listener
  return () => {
    window.removeEventListener('resize', handleResize);
  };
}