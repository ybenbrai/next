"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useGameRenderer } from "@/hooks/useGameRenderer";
import { useGameScene } from "@/hooks/useGameScene";
import { useGameCamera } from "@/hooks/useGameCamera";
import { useGameInput } from "@/hooks/useGameInput";
import { useGamePlayer } from "@/hooks/useGamePlayer";
import { useGameLoop } from "@/hooks/useGameLoop";

/**
 * Main Game Canvas Component
 *
 * This component orchestrates all game systems using custom hooks:
 * - useGameRenderer: Manages Three.js WebGL renderer
 * - useGameScene: Handles scene setup, lighting, and environment
 * - useGameCamera: Manages camera and mouse controls
 * - useGameInput: Processes keyboard input
 * - useGamePlayer: Handles player object and movement
 * - useGameLoop: Manages the main game loop
 *
 * The component follows React best practices with:
 * - Clean separation of concerns
 * - Proper cleanup on unmount
 * - Custom hooks for reusability
 * - Clear component structure
 */
export default function GameCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  // Initialize game systems
  const rendererRef = useGameRenderer();
  const { scene: sceneRef } = useGameScene();
  const {
    camera: cameraRef,
    updateCameraFollow,
    handleResize,
  } = useGameCamera();
  const { getInputState } = useGameInput();
  const { getPlayerMesh, updatePlayerInput, updatePlayer, getPlayerPosition } =
    useGamePlayer();

  // Setup game loop
  const gameLoop = useGameLoop({
    onUpdate: (deltaTime: number) => {
      // Update input
      const inputState = getInputState();
      updatePlayerInput(inputState);

      // Update player
      updatePlayer(deltaTime);

      // Update camera to follow player with rotation
      const player = getPlayerMesh();
      const playerRotation = player ? player.rotation.y : 0;
      updateCameraFollow(getPlayerPosition(), playerRotation);

      // Render the scene
      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
    },
  });

  // Initialize game
  useEffect(() => {
    if (
      !mountRef.current ||
      !rendererRef.current ||
      !sceneRef.current ||
      !cameraRef.current
    )
      return;

    // Add renderer to DOM
    mountRef.current.appendChild(rendererRef.current.domElement);

    // Add player to scene
    const playerMesh = getPlayerMesh();
    if (playerMesh) {
      sceneRef.current.add(playerMesh);
    }

    // Setup resize handler
    const handleWindowResize = () => {
      handleResize();
      if (rendererRef.current) {
        rendererRef.current.setSize(window.innerWidth, window.innerHeight);
      }
    };

    window.addEventListener("resize", handleWindowResize);

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleWindowResize);

      if (
        mountRef.current &&
        rendererRef.current &&
        rendererRef.current.domElement
      ) {
        mountRef.current.removeChild(rendererRef.current.domElement);
      }
    };
  }, [rendererRef, sceneRef, cameraRef, getPlayerMesh, handleResize]);

  return (
    <div
      ref={mountRef}
      style={{
        width: "100vw",
        height: "100vh",
        cursor: "grab",
      }}
    />
  );
}
