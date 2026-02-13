// Minimal Live2D initialization and controls
let live2dManager;

// Track if initialization has already occurred to prevent duplicates
let hasInitialized = false;

// Initialize Live2D after all libraries are loaded
async function initializeLive2D() {
    // Prevent duplicate initialization
    if (hasInitialized) {
        console.log('Live2D already initialized, skipping...');
        return;
    }
    
    console.log('Starting Live2D initialization...');
    
    // Mark as initialized to prevent duplicate calls
    hasInitialized = true;
    
    // Wait a bit to ensure all scripts are fully loaded
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    console.log('PIXI available:', typeof PIXI !== 'undefined');
    console.log('PIXI.live2d available:', typeof PIXI.live2d !== 'undefined');
    console.log('Live2DModel available:', typeof PIXI.live2d?.Live2DModel !== 'undefined');
    
    // Check if required libraries are loaded
    if (typeof PIXI === 'undefined') {
        console.error('PIXI.js library is not loaded');
        hasInitialized = false; // Reset the flag so it can try again later
        return;
    }
    
    if (typeof PIXI.live2d === 'undefined') {
        console.error('PIXI Live2D plugin is not not loaded');
        hasInitialized = false; // Reset the flag so it can try again later
        return;
    }
    
    if (typeof PIXI.live2d.Live2DModel === 'undefined') {
        console.error('PIXI.live2d.Live2DModel is not available');
        console.log('Available PIXI.live2d properties:', Object.keys(PIXI.live2d || {}));
        hasInitialized = false; // Reset the flag so it can try again later
        return;
    }
    
    console.log('All required libraries are loaded successfully');
    
    try {
        // Wait for the global live2dManager to be available
        // The live2d.js file already creates window.live2dManager
        if (typeof window.live2dManager === 'undefined') {
            console.error('Global live2dManager is not available');
            hasInitialized = false; // Reset the flag so it can try again later
            return;
        }
        
        console.log('Using global live2dManager instance');
        live2dManager = window.live2dManager;
        
        // Initialize the PIXI application
        await live2dManager.initPIXI('live2d-canvas', 'live2d-container', {
            width: window.innerWidth,
            height: window.innerHeight,
            autoStart: true,
            transparent: true,
            backgroundAlpha: 0
        });
        
        console.log('PIXI application initialized');
        
        // Load the mao_pro model which exists in the static directory
        // const modelPath = '/static/mao_pro/mao_pro.model3.json';
        const modelPath = './static/ZhenYeBaiYin/ZhenYeBaiYin.model3.json';
        
        await live2dManager.loadModel(modelPath, {
            dragEnabled: true,
            wheelEnabled: true,
            mouseTracking: false
        });
        
        console.log('Live2D model loaded successfully');
    } catch (error) {
        console.error('Failed to initialize Live2D:', error);
        console.error('Error details:', error.message, error.stack);
        hasInitialized = false; // Reset the flag so it can try again later
    }
}

// Initialize after a slight delay to ensure all dependencies are loaded
// Only if not in a React environment where it's handled separately
if (!window.REACT_APP) {
    document.addEventListener('DOMContentLoaded', async () => {
        // Small delay to ensure all scripts are loaded
        setTimeout(initializeLive2D, 500);
    });
}

// Global functions for the buttons - only define once
function setEmotion(emotion) {
    if (window.live2dManager) {
        return window.live2dManager.setEmotion(emotion);
    } else {
        console.error('live2dManager not available');
        return Promise.resolve(); // Return a resolved promise for consistency
    }
}

// Function to open mouth on the model
function setMouthOpen(value) {
    if (window.live2dManager) {
        window.live2dManager.setMouth(value);
    } else {
        console.error('live2dManager not available');
    }
}

// Function to close mouth on the model
function closeMouth() {
    if (window.live2dManager) {
        window.live2dManager.setMouth(0);
    } else {
        console.error('live2dManager not available');
    }
}

// Function to get motion duration
function getMotionDuration() {
    if (window.live2dManager) {
        return window.live2dManager.getMotionDuration();
    } else {
        console.error('getMotionDuration not available');
    }
}

// Function to play simple motion
function playSimpleMotion(motionType) {
    if (window.live2dManager) {
        window.live2dManager.playSimpleMotion(motionType);
    } else {
        console.error('live2dManager not available');
    }
}

// Handle window resize
window.addEventListener('resize', () => {
    if (window.live2dManager && window.live2dManager.getPIXIApp()) {
        const app = window.live2dManager.getPIXIApp();
        app.renderer.resize(window.innerWidth, window.innerHeight);
    }
});
