import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GAME_CONSTANTS } from "@/constants/game.constants";

/**
 * Custom hook for managing Three.js scene
 * Handles scene setup, lighting, and ground/grid creation
 */
export const useGameScene = () => {
  const sceneRef = useRef<THREE.Scene | null>(null);
  const groundRef = useRef<THREE.Mesh | null>(null);
  const gridRef = useRef<THREE.GridHelper | null>(null);

  useEffect(() => {
    // Initialize scene
    const initScene = () => {
      const scene = new THREE.Scene();
      sceneRef.current = scene;
      return scene;
    };

    // Setup lighting
    const setupLighting = (scene: THREE.Scene) => {
      // Ambient light
      const ambientLight = new THREE.AmbientLight(
        GAME_CONSTANTS.LIGHTING.AMBIENT.COLOR,
        GAME_CONSTANTS.LIGHTING.AMBIENT.INTENSITY
      );
      scene.add(ambientLight);

      // Directional light
      const directionalLight = new THREE.DirectionalLight(
        GAME_CONSTANTS.LIGHTING.DIRECTIONAL.COLOR,
        GAME_CONSTANTS.LIGHTING.DIRECTIONAL.INTENSITY
      );

      directionalLight.position.set(
        GAME_CONSTANTS.LIGHTING.DIRECTIONAL.POSITION.x,
        GAME_CONSTANTS.LIGHTING.DIRECTIONAL.POSITION.y,
        GAME_CONSTANTS.LIGHTING.DIRECTIONAL.POSITION.z
      );

      if (GAME_CONSTANTS.RENDERER.SHADOWS) {
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width =
          GAME_CONSTANTS.RENDERER.SHADOW_MAP_SIZE;
        directionalLight.shadow.mapSize.height =
          GAME_CONSTANTS.RENDERER.SHADOW_MAP_SIZE;
        directionalLight.shadow.camera.near = 0.5;
        directionalLight.shadow.camera.far = 50;
        directionalLight.shadow.camera.left = -10;
        directionalLight.shadow.camera.right = 10;
        directionalLight.shadow.camera.top = 10;
        directionalLight.shadow.camera.bottom = -10;
      }

      scene.add(directionalLight);
    };

    // Create ground
    const createGround = (scene: THREE.Scene) => {
      const groundGeometry = new THREE.PlaneGeometry(
        GAME_CONSTANTS.GROUND.SIZE,
        GAME_CONSTANTS.GROUND.SIZE
      );

      const groundMaterial = new THREE.MeshStandardMaterial({
        color: GAME_CONSTANTS.GROUND.COLOR,
        metalness: GAME_CONSTANTS.GROUND.METALNESS,
        roughness: GAME_CONSTANTS.GROUND.ROUGHNESS,
      });

      const ground = new THREE.Mesh(groundGeometry, groundMaterial);
      ground.rotation.x = -Math.PI / 2;
      ground.receiveShadow = true;

      groundRef.current = ground;
      scene.add(ground);
    };

    // Create grid helper
    const createGrid = (scene: THREE.Scene) => {
      const grid = new THREE.GridHelper(
        GAME_CONSTANTS.GRID.SIZE,
        GAME_CONSTANTS.GRID.DIVISIONS,
        GAME_CONSTANTS.GRID.COLOR,
        GAME_CONSTANTS.GRID.COLOR
      );

      grid.position.y = 0.01; // Slightly above ground
      gridRef.current = grid;
      scene.add(grid);
    };

    // Initialize everything
    const scene = initScene();
    setupLighting(scene);
    createGround(scene);
    createGrid(scene);

    // Cleanup
    return () => {
      if (groundRef.current) {
        groundRef.current.geometry.dispose();
        if (Array.isArray(groundRef.current.material)) {
          groundRef.current.material.forEach((material) => material.dispose());
        } else {
          groundRef.current.material.dispose();
        }
      }
    };
  }, []);

  return {
    scene: sceneRef,
    ground: groundRef,
    grid: gridRef,
  };
};
