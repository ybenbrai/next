import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Game loop hook interface
 */
interface GameLoopCallbacks {
  onUpdate: (deltaTime: number) => void;
}

/**
 * Custom hook for managing game loop
 * Handles animation frame updates and timing
 */
export const useGameLoop = (callbacks: GameLoopCallbacks) => {
  const animationIdRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const isRunningRef = useRef<boolean>(false);

  useEffect(() => {
    // Start game loop
    const startGameLoop = () => {
      isRunningRef.current = true;
      lastTimeRef.current = performance.now();
      animate();
    };

    // Stop game loop
    const stopGameLoop = () => {
      isRunningRef.current = false;
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
        animationIdRef.current = null;
      }
    };

    // Animation loop
    const animate = () => {
      if (!isRunningRef.current) return;

      const currentTime = performance.now();
      const deltaTime = (currentTime - lastTimeRef.current) / 1000; // Convert to seconds
      lastTimeRef.current = currentTime;

      // Call update callback
      callbacks.onUpdate(deltaTime);

      // Continue animation loop
      animationIdRef.current = requestAnimationFrame(animate);
    };

    // Start the game loop
    startGameLoop();

    // Cleanup
    return () => {
      stopGameLoop();
    };
  }, [callbacks]);

  // Animation loop
  const animate = () => {
    if (!isRunningRef.current) return;

    const currentTime = performance.now();
    const deltaTime = (currentTime - lastTimeRef.current) / 1000; // Convert to seconds
    lastTimeRef.current = currentTime;

    // Call update callback
    callbacks.onUpdate(deltaTime);

    // Continue animation loop
    animationIdRef.current = requestAnimationFrame(animate);
  };

  // Manual control methods
  const start = () => {
    if (!isRunningRef.current) {
      isRunningRef.current = true;
      lastTimeRef.current = performance.now();
      animate();
    }
  };

  const stop = () => {
    isRunningRef.current = false;
    if (animationIdRef.current) {
      cancelAnimationFrame(animationIdRef.current);
      animationIdRef.current = null;
    }
  };

  return {
    start,
    stop,
    isRunning: isRunningRef.current,
  };
};
