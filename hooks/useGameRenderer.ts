import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GAME_CONSTANTS } from "@/constants/game.constants";

/**
 * Custom hook for managing Three.js renderer
 * Handles WebGL renderer setup, resize events, and cleanup
 */
export const useGameRenderer = () => {
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);

  useEffect(() => {
    // Initialize renderer
    const initRenderer = () => {
      const renderer = new THREE.WebGLRenderer({
        antialias: GAME_CONSTANTS.RENDERER.ANTIALIAS,
      });

      renderer.setSize(window.innerWidth, window.innerHeight);

      if (GAME_CONSTANTS.RENDERER.SHADOWS) {
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      }

      return renderer;
    };

    // Setup resize handler
    const handleResize = () => {
      if (rendererRef.current) {
        rendererRef.current.setSize(window.innerWidth, window.innerHeight);
      }
    };

    // Initialize
    rendererRef.current = initRenderer();
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
      if (rendererRef.current) {
        rendererRef.current.dispose();
      }
    };
  }, []);

  return rendererRef;
};
