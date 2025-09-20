/**
 * Game Constants
 * Centralized configuration for all game parameters
 */

export const GAME_CONSTANTS = {
  // Rendering
  RENDERER: {
    ANTIALIAS: true,
    SHADOWS: true,
    SHADOW_MAP_SIZE: 2048,
  },

  // Camera
  CAMERA: {
    FOV: parseFloat(process.env.NEXT_PUBLIC_CAMERA_FOV || "75"),
    NEAR: parseFloat(process.env.NEXT_PUBLIC_CAMERA_NEAR || "0.1"),
    FAR: parseFloat(process.env.NEXT_PUBLIC_CAMERA_FAR || "1000"),
    FOLLOW_OFFSET: {
      x: parseFloat(process.env.NEXT_PUBLIC_CAMERA_FOLLOW_OFFSET_X || "0"),
      y: parseFloat(process.env.NEXT_PUBLIC_CAMERA_HEIGHT || "8"),
      z: parseFloat(process.env.NEXT_PUBLIC_CAMERA_DISTANCE || "15"),
    },
    FOLLOW_SMOOTHNESS: parseFloat(
      process.env.NEXT_PUBLIC_CAMERA_FOLLOW_SMOOTHNESS || "0.05"
    ),
    MOUSE_SENSITIVITY: parseFloat(
      process.env.NEXT_PUBLIC_CAMERA_MOUSE_SENSITIVITY || "0.002"
    ),
    RETURN_TO_CENTER_DELAY: parseInt(
      process.env.NEXT_PUBLIC_CAMERA_RETURN_TO_CENTER_DELAY || "2000"
    ),
    PITCH_LIMITS: {
      MAX_UP: parseFloat(
        process.env.NEXT_PUBLIC_CAMERA_PITCH_MAX_UP || "0.523598776"
      ), // 30 degrees
      MAX_DOWN: parseFloat(
        process.env.NEXT_PUBLIC_CAMERA_PITCH_MAX_DOWN || "-0.261799388"
      ), // -15 degrees
    },
    GROUND_LEVEL: parseFloat(
      process.env.NEXT_PUBLIC_CAMERA_GROUND_LEVEL || "0"
    ),
  },

  // Player
  PLAYER: {
    SIZE: 1,
    SPEED: 0.1,
    MIN_Y: 0.5,
    BOUNDARY: 9,
    MATERIALS: {
      METALNESS: 0.8,
      ROUGHNESS: 0.2,
      EMISSIVE_INTENSITY: 0.1,
    },
    COLORS: [
      0xff6b6b, // Red
      0x4ecdc4, // Teal
      0x45b7d1, // Blue
      0x96ceb4, // Green
      0xfeca57, // Yellow
      0xff9ff3, // Pink
    ],
  },

  // Ground
  GROUND: {
    SIZE: 20,
    COLOR: 0x2c3e50,
    METALNESS: 0.1,
    ROUGHNESS: 0.8,
  },

  // Grid
  GRID: {
    SIZE: 20,
    DIVISIONS: 20,
    COLOR: 0x34495e,
  },

  // Lighting
  LIGHTING: {
    AMBIENT: {
      COLOR: 0x404040,
      INTENSITY: 0.3,
    },
    DIRECTIONAL: {
      COLOR: 0xffffff,
      INTENSITY: 1,
      POSITION: { x: 5, y: 10, z: 5 },
    },
  },

  // Input
  INPUT: {
    KEYS: {
      FORWARD: ["w", "ArrowUp"],
      BACKWARD: ["s", "ArrowDown"],
      LEFT: ["a", "ArrowLeft"],
      RIGHT: ["d", "ArrowRight"],
    },
  },

  // Physics
  PHYSICS: {
    GRAVITY: -0.01,
    FRICTION: 0.95,
    BOUNCE: 0.8,
  },
} as const;

export type GameConstants = typeof GAME_CONSTANTS;
