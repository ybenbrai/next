import * as THREE from "three";

export interface GameObject {
  id: string;
  mesh: THREE.Mesh;
  position: THREE.Vector3;
  rotation: THREE.Euler;
  scale: THREE.Vector3;
  update(deltaTime: number): void;
  dispose(): void;
}

export interface PlayerConfig {
  size: number;
  speed: number;
  minY: number;
  boundary: number;
  materials: {
    metalness: number;
    roughness: number;
    emissiveIntensity: number;
  };
}

export interface InputState {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
}

export interface GameState {
  isRunning: boolean;
  deltaTime: number;
  lastTime: number;
  input: InputState;
}

export interface RendererConfig {
  antialias: boolean;
  shadows: boolean;
  shadowMapSize: number;
}

export interface CameraConfig {
  fov: number;
  near: number;
  far: number;
  position: {
    x: number;
    y: number;
    z: number;
  };
  follow: {
    offsetX: number;
    offsetY: number;
    offsetZ: number;
    smoothness: number;
    sensitivity: number;
  };
}

export interface LightingConfig {
  ambient: {
    color: number;
    intensity: number;
  };
  directional: {
    color: number;
    intensity: number;
    position: {
      x: number;
      y: number;
      z: number;
    };
  };
}

export interface GroundConfig {
  size: number;
  color: number;
  metalness: number;
  roughness: number;
}

export interface GridConfig {
  size: number;
  divisions: number;
  color: number;
}
