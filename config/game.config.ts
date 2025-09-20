export const gameConfig = {
  title: process.env.NEXT_PUBLIC_GAME_TITLE || "Paper 3D Game",
  version: process.env.NEXT_PUBLIC_GAME_VERSION || "1.0.0",

  renderer: {
    antialias: process.env.NEXT_PUBLIC_RENDERER_ANTIALIAS === "true",
    shadows: process.env.NEXT_PUBLIC_RENDERER_SHADOWS === "true",
    shadowMapSize: parseInt(
      process.env.NEXT_PUBLIC_RENDERER_SHADOW_MAP_SIZE || "2048"
    ),
  },

  camera: {
    fov: parseInt(process.env.NEXT_PUBLIC_CAMERA_FOV || "75"),
    near: parseFloat(process.env.NEXT_PUBLIC_CAMERA_NEAR || "0.1"),
    far: parseInt(process.env.NEXT_PUBLIC_CAMERA_FAR || "1000"),
    position: {
      x: parseInt(process.env.NEXT_PUBLIC_CAMERA_POSITION_X || "0"),
      y: parseInt(process.env.NEXT_PUBLIC_CAMERA_POSITION_Y || "5"),
      z: parseInt(process.env.NEXT_PUBLIC_CAMERA_POSITION_Z || "10"),
    },
    follow: {
      offsetX: parseInt(process.env.NEXT_PUBLIC_CAMERA_OFFSET_X || "0"),
      offsetY: parseInt(process.env.NEXT_PUBLIC_CAMERA_OFFSET_Y || "5"),
      offsetZ: parseInt(process.env.NEXT_PUBLIC_CAMERA_OFFSET_Z || "10"),
      smoothness: parseFloat(
        process.env.NEXT_PUBLIC_CAMERA_SMOOTHNESS || "0.05"
      ),
      sensitivity: parseFloat(
        process.env.NEXT_PUBLIC_CAMERA_SENSITIVITY || "0.002"
      ),
    },
  },

  player: {
    size: parseFloat(process.env.NEXT_PUBLIC_PLAYER_SIZE || "1"),
    speed: parseFloat(process.env.NEXT_PUBLIC_PLAYER_SPEED || "0.1"),
    minY: parseFloat(process.env.NEXT_PUBLIC_PLAYER_MIN_Y || "0.5"),
    boundary: parseInt(process.env.NEXT_PUBLIC_PLAYER_BOUNDARY || "9"),
    materials: {
      metalness: 0.8,
      roughness: 0.2,
      emissiveIntensity: 0.1,
    },
  },

  ground: {
    size: parseInt(process.env.NEXT_PUBLIC_GROUND_SIZE || "20"),
    color: parseInt(process.env.NEXT_PUBLIC_GROUND_COLOR || "0x2c3e50", 16),
    metalness: parseFloat(process.env.NEXT_PUBLIC_GROUND_METALNESS || "0.1"),
    roughness: parseFloat(process.env.NEXT_PUBLIC_GROUND_ROUGHNESS || "0.8"),
  },

  lighting: {
    ambient: {
      color: parseInt(
        process.env.NEXT_PUBLIC_AMBIENT_LIGHT_COLOR || "0x404040",
        16
      ),
      intensity: parseFloat(
        process.env.NEXT_PUBLIC_AMBIENT_LIGHT_INTENSITY || "0.3"
      ),
    },
    directional: {
      color: parseInt(
        process.env.NEXT_PUBLIC_DIRECTIONAL_LIGHT_COLOR || "0xffffff",
        16
      ),
      intensity: parseFloat(
        process.env.NEXT_PUBLIC_DIRECTIONAL_LIGHT_INTENSITY || "1"
      ),
      position: {
        x: parseInt(
          process.env.NEXT_PUBLIC_DIRECTIONAL_LIGHT_POSITION_X || "5"
        ),
        y: parseInt(
          process.env.NEXT_PUBLIC_DIRECTIONAL_LIGHT_POSITION_Y || "10"
        ),
        z: parseInt(
          process.env.NEXT_PUBLIC_DIRECTIONAL_LIGHT_POSITION_Z || "5"
        ),
      },
    },
  },

  grid: {
    size: parseInt(process.env.NEXT_PUBLIC_GRID_SIZE || "20"),
    divisions: parseInt(process.env.NEXT_PUBLIC_GRID_DIVISIONS || "20"),
    color: parseInt(process.env.NEXT_PUBLIC_GRID_COLOR || "0x34495e", 16),
  },
} as const;

export type GameConfig = typeof gameConfig;
