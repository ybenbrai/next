# Game Extension Guide

## Overview

This guide explains how to extend the refactored game code to add new features, entities, and systems.

## Code Structure

### 📁 **File Organization**

```
├── components/
│   └── GameCanvas.tsx          # Main game component (orchestrates everything)
├── hooks/                      # Custom React hooks for game systems
│   ├── useGameRenderer.ts      # WebGL renderer management
│   ├── useGameScene.ts         # Scene setup and environment
│   ├── useGameCamera.ts        # Camera and mouse controls
│   ├── useGameInput.ts         # Keyboard input handling
│   ├── useGamePlayer.ts        # Player object and movement
│   └── useGameLoop.ts          # Main game loop
├── constants/
│   └── game.constants.ts       # All game configuration
├── types/
│   └── entity.types.ts         # TypeScript interfaces
├── utils/
│   └── entityFactory.ts        # Entity creation functions
└── lib/                        # Legacy modular architecture (kept for reference)
```

## Adding New Entities

### 1. **Define Entity Interface**

Add new entity types to `types/entity.types.ts`:

```typescript
export interface PowerUpEntity extends GameEntity {
  powerUpType: PowerUpType;
  duration: number;
  effect: (target: PlayerEntity) => void;

  // Power-up specific methods
  activate(target: PlayerEntity): void;
  deactivate(target: PlayerEntity): void;
}
```

### 2. **Create Entity Factory Function**

Add creation function to `utils/entityFactory.ts`:

```typescript
export const createPowerUpEntity = (
  id: string,
  powerUpType: PowerUpType,
  position: THREE.Vector3 = new THREE.Vector3()
): PowerUpEntity => {
  // Implementation here
};
```

### 3. **Add to Game Constants**

Add configuration to `constants/game.constants.ts`:

```typescript
POWER_UPS: {
  SPEED_BOOST: { duration: 5000, multiplier: 2.0 },
  HEALTH_PACK: { amount: 25 },
  // ... other power-ups
},
```

### 4. **Create Custom Hook (Optional)**

For complex entities, create a custom hook:

```typescript
// hooks/usePowerUps.ts
export const usePowerUps = () => {
  const powerUpsRef = useRef<Map<string, PowerUpEntity>>(new Map());

  const addPowerUp = (powerUp: PowerUpEntity) => {
    powerUpsRef.current.set(powerUp.id, powerUp);
  };

  const updatePowerUps = (deltaTime: number) => {
    // Update all power-ups
  };

  return { addPowerUp, updatePowerUps };
};
```

## Adding New Systems

### 1. **Physics System**

Create `hooks/usePhysics.ts`:

```typescript
export const usePhysics = () => {
  const updatePhysics = (entities: GameEntity[], deltaTime: number) => {
    entities.forEach((entity) => {
      // Apply gravity, friction, collision detection
    });
  };

  return { updatePhysics };
};
```

### 2. **Audio System**

Create `hooks/useAudio.ts`:

```typescript
export const useAudio = () => {
  const playSound = (soundId: string) => {
    // Play sound effect
  };

  const playMusic = (musicId: string) => {
    // Play background music
  };

  return { playSound, playMusic };
};
```

### 3. **UI System**

Create `hooks/useGameUI.ts`:

```typescript
export const useGameUI = () => {
  const [health, setHealth] = useState(100);
  const [score, setScore] = useState(0);

  const updateHealth = (newHealth: number) => {
    setHealth(newHealth);
  };

  return { health, score, updateHealth };
};
```

## Adding New Levels

### 1. **Level Configuration**

Create `constants/levels.constants.ts`:

```typescript
export const LEVELS = {
  LEVEL_1: {
    name: "Tutorial",
    enemies: 3,
    items: 5,
    obstacles: 10,
    spawnPoints: [
      { x: 0, y: 0, z: 0 },
      { x: 5, y: 0, z: 5 },
    ],
  },
  // ... other levels
};
```

### 2. **Level Manager Hook**

Create `hooks/useLevelManager.ts`:

```typescript
export const useLevelManager = () => {
  const [currentLevel, setCurrentLevel] = useState("LEVEL_1");

  const loadLevel = (levelId: string) => {
    const level = LEVELS[levelId];
    // Spawn entities, set up environment
  };

  return { currentLevel, loadLevel };
};
```

## Adding Multiplayer

### 1. **Network Manager**

Create `hooks/useNetworkManager.ts`:

```typescript
export const useNetworkManager = () => {
  const [players, setPlayers] = useState<Map<string, PlayerEntity>>(new Map());

  const connect = (serverUrl: string) => {
    // Connect to server
  };

  const sendPlayerUpdate = (playerData: PlayerData) => {
    // Send player state to server
  };

  return { players, connect, sendPlayerUpdate };
};
```

### 2. **Player Synchronization**

Update `useGamePlayer.ts` to handle network updates:

```typescript
const updatePlayerFromNetwork = (networkData: PlayerData) => {
  // Update player position from network
};
```

## Best Practices

### 1. **Separation of Concerns**

- Keep game logic in hooks
- Keep UI logic in components
- Keep configuration in constants
- Keep types in type files

### 2. **Performance Optimization**

- Use `useMemo` for expensive calculations
- Use `useCallback` for event handlers
- Implement object pooling for frequently created/destroyed entities
- Use LOD (Level of Detail) for distant objects

### 3. **Error Handling**

- Add try-catch blocks in critical functions
- Implement fallback behaviors
- Add logging for debugging
- Validate input parameters

### 4. **Testing**

- Write unit tests for utility functions
- Test custom hooks with React Testing Library
- Add integration tests for game systems
- Test performance with large numbers of entities

## Example: Adding a Collectible Coin System

### 1. **Add to Constants**

```typescript
// constants/game.constants.ts
COINS: {
  VALUE: 10,
  ROTATION_SPEED: 2.0,
  BOUNCE_HEIGHT: 0.5,
  COLLECTION_RANGE: 1.0,
},
```

### 2. **Create Coin Entity**

```typescript
// utils/entityFactory.ts
export const createCoinEntity = (
  id: string,
  position: THREE.Vector3
): ItemEntity => {
  // Implementation with coin-specific behavior
};
```

### 3. **Create Coin Manager Hook**

```typescript
// hooks/useCoins.ts
export const useCoins = () => {
  const coinsRef = useRef<Map<string, ItemEntity>>(new Map());
  const [score, setScore] = useState(0);

  const spawnCoin = (position: THREE.Vector3) => {
    const coin = createCoinEntity(generateId(), position);
    coinsRef.current.set(coin.id, coin);
  };

  const collectCoin = (coinId: string) => {
    const coin = coinsRef.current.get(coinId);
    if (coin) {
      setScore((prev) => prev + GAME_CONSTANTS.COINS.VALUE);
      coin.collect();
      coinsRef.current.delete(coinId);
    }
  };

  return { coins: coinsRef.current, score, spawnCoin, collectCoin };
};
```

### 4. **Integrate into GameCanvas**

```typescript
// components/GameCanvas.tsx
const { coins, score, spawnCoin, collectCoin } = useCoins();

// Add to game loop
onUpdate: (deltaTime: number) => {
  // ... existing update logic

  // Check coin collection
  coins.forEach(coin => {
    if (coin.position.distanceTo(getPlayerPosition()) < GAME_CONSTANTS.COINS.COLLECTION_RANGE) {
      collectCoin(coin.id);
    }
  });
},
```

This structure makes it easy to add new features while maintaining clean, scalable code!
