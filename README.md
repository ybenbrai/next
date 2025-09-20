# Paper 3D Game

A scalable Next.js + Three.js 3D game with a modular architecture.

## Architecture

### 🏗️ **Modular Design**

- **GameManager**: Central game loop and state management
- **InputManager**: Keyboard input handling
- **RendererManager**: WebGL rendering configuration
- **CameraManager**: Camera positioning and controls
- **LightingManager**: Scene lighting setup
- **Game Objects**: Player, Ground, GridHelper components

### ⚙️ **Configuration System**

All game parameters are configurable via environment variables in `config/game.config.ts`:

```typescript
// Example configuration
NEXT_PUBLIC_PLAYER_SPEED = 0.1;
NEXT_PUBLIC_CAMERA_FOV = 75;
NEXT_PUBLIC_GROUND_SIZE = 20;
```

### 🎮 **Game Features**

- **Player Movement**: WASD/Arrow key controls
- **Physics**: Collision detection and boundary constraints
- **Rendering**: Shadows, lighting, and materials
- **Responsive**: Automatic window resize handling

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Configuration

Copy `.env.example` to `.env.local` and customize game parameters:

```bash
cp .env.example .env.local
```

## Project Structure

```
├── components/
│   └── GameCanvas.tsx          # Main game component
├── config/
│   └── game.config.ts          # Game configuration
├── lib/
│   ├── game/                   # Game logic
│   │   ├── GameManager.ts      # Main game controller
│   │   ├── Player.ts           # Player game object
│   │   ├── Ground.ts           # Ground game object
│   │   └── GridHelper.ts       # Grid helper
│   ├── input/
│   │   └── InputManager.ts     # Input handling
│   └── rendering/              # Rendering systems
│       ├── RendererManager.ts  # WebGL renderer
│       ├── CameraManager.ts    # Camera controls
│       └── LightingManager.ts  # Lighting setup
├── types/
│   └── game.types.ts           # TypeScript definitions
└── app/
    └── page.tsx                # Main page
```

## Scalability Features

- **Modular Architecture**: Easy to add new game objects
- **Configuration-Driven**: All parameters externalized
- **Type Safety**: Full TypeScript support
- **Memory Management**: Proper cleanup and disposal
- **Performance**: Optimized rendering and updates
- **Extensible**: Easy to add new features and systems
