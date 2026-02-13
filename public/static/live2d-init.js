// Ensure the Live2DManager is available globally
// This file is loaded after live2d.js to create the global instance

// Wait for the DOM to be ready and all libraries to load
document.addEventListener('DOMContentLoaded', () => {
    // Create the live2dManager instance after all scripts are loaded
    if (typeof Live2DManager !== 'undefined') {
        window.live2dManager = new Live2DManager();
        console.log('Live2DManager instance created globally');
    } else {
        console.error('Live2DManager class is not available');
    }
});

// Also create it immediately if DOM is already loaded
if (document.readyState === 'loading') {
    // Still loading, the event listener above will handle it
} else {
    // DOM is already loaded, create the instance now
    if (typeof Live2DManager !== 'undefined') {
        window.live2dManager = new Live2DManager();
        console.log('Live2DManager instance created globally (immediate)');
    } else {
        console.error('Live2DManager class is not available');
    }
}