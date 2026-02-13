# Next.js Live2D Demo Project

A high-performance Live2D demonstration project built with **Next.js 14+**. This project integrates the Live2D Cubism (v2/v4) runtime using **PIXI.js** for rendering and **Zustand** for state management.

## ✨ Features

*   **Interactive Controls**:
    *   **Drag & Move**: Click and hold to reposition the model.
    *   **Zoom**: Use the mouse wheel to scale the model.
    *   **Expression Switching**: Trigger predefined expressions via UI buttons.
*   **State Management**: Centralized control of position, scale, and animation states using Zustand.

## 📂 Directory Structure

The structure of the `public/static` directory is critical as it contains the core Live2D runtimes and model assets.

```text
.
├── public/
│   └── static/              # ⚠️ Core Static Assets (Required)
│       ├── libs/            # Live2D & PIXI Libraries
│       │   ├── live2d.min.js
│       │   ├── live2dcubismcore.min.js
│       │   ├── index.min.js 
│       │   └── pixi.min.js
│       ├── live2d.js        # Core logic wrapper
│       ├── live2d-init.js   # Initialization script
│       ├── script.js        # Global bridge between React and Live2D
│       └── Resources/       # Model files (.model3.json, etc.)
├── src/
│   ├── app/
│   │   └── page.tsx         # Main entry point
│   ├── components/
│   │   ├── Live2DCanvas.tsx # Canvas & Event handling
│   │   ├── Live2DLoader.tsx # Script injection manager
│   │   └── Live2DSidebar.tsx# Main UI container
│   ├── hooks/
│   │   └── useLive2d.ts     # Store-to-Component logic
│   ├── store/
│   │   └── live2dStore.ts   # Global state
│   └── utils/
│       └── screenUtils.ts   # Layout utilities
```

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Prepare Assets
**Important**: Copy your Live2D core libraries and model assets into `public/static/`. The model will not load if these files are missing.

### 3. Run Development Server
```bash
npm run dev
```

## ⚙️ Configuration

### Default Position & Scale
Modify the props in `src/components/Live2DSidebar.tsx` or `src/app/page.tsx`:
```tsx
<Live2DSidebar 
  initialPosition={{ x: 0, y: 50 }} // x: Horizontal, y: Vertical offset
  initialScale={0.5}                // Zoom level
/>
```

### Expression List
Update the `expressions` array in `src/hooks/useLive2d.ts` to match your model's `.model3.json` definitions:
```typescript
const expressions: Expression[] = [
  { name: 'HeartEyes_01', label: '😍 Heart Eyes' }, 
  { name: 'Angry_01', label: '😠 Angry' },
];
```

### Changing Models
1. Place your model folder in `public/static/Resources/`.
2. Update the model path in `public/static/script.js`.

## 🎭 Naming Conventions & Logic

### Expression Naming
To support emotion categorization and randomization, follow these naming rules:

1.  **Grouped Expressions**: Use underscores (e.g., `happy_01`, `happy_02`). The system automatically groups these for random playback within the "happy" category.
2.  **Independent Expressions**: Use single strings (e.g., `surprised`). These are assigned to the `neutral` group.
3.  **Permanent Expressions**: Prefix with `常驻_` (e.g., `常驻_blink`) for animations that persist during idle states.

### Motions vs. Expressions
*   **Conflict Warning**: Some models (like Murasame) include facial parameters in their Motion files which may override active Expressions.
*   **Best Practice**: Avoid identical names for Motions and Expressions to prevent parameter conflicts.

### Model Modification Steps
1.  **Edit `model3.json`**:
    *   Configure `FileReferences.Motions` for animation grouping.
    *   Configure `FileReferences.Expressions` for facial paths.
    *   Ensure the `Name` fields match the naming conventions above.
    *   **Note**: If these sections are missing from your `model3.json`, you must manually add them under `FileReferences`.

### Customizing Simple Motions
You can customize the simple motions by modifying the `playSimpleMotion` function in `public/static/live2d.js`. The function uses `setParameterValueById` to adjust model parameters for different motions:

*   **Movements**: Use parameters like `ParamAngleX`, `ParamAngleY`, and `ParamAngleZ` to control head rotation
    *   `ParamAngleX`: Tilt head left/right
    *   `ParamAngleY`: Nod head up/down
    *   `ParamAngleZ`: Rotate head clockwise/counterclockwise
    
To add custom motions, modify the switch statement in the `playSimpleMotion` function and add cases with appropriate parameter adjustments and timing:

```javascript
case 'custom_motion':
    // Example: Custom motion combining head tilt and body shift
    this.currentModel.internalModel.coreModel.setParameterValueById('ParamAngleX', 10);
    this.currentModel.internalModel.coreModel.setParameterValueById('ParamBodyAngleX', -5);
    
    const customTimer = setTimeout(() => {
        // Reset parameters to neutral position
        this.currentModel.internalModel.coreModel.setParameterValueById('ParamAngleX', 0);
        this.currentModel.internalModel.coreModel.setParameterValueById('ParamBodyAngleX', 0);
        this.motionTimer = null;
        this.clearEmotionEffects();
    }, 1500); // Duration in milliseconds
    
    this.motionTimer = { type: 'timeout', id: customTimer };
    break;
```

## 🙏 Credits
The Live2D implementation and control logic in this project are based on/referenced from Project N.E.K.O:
https://github.com/Project-N-E-K-O/N.E.K.O

However, I did a few modifications to their original code, so it is **NOT** identical.

## 📄 License
MIT