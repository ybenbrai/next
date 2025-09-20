"use client";

import { useEffect, useRef } from "react";
import { GameManager } from "@/lib/game/GameManager";

export default function GameCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);
  const gameManagerRef = useRef<GameManager | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // Initialize game manager
    const gameManager = new GameManager();
    gameManagerRef.current = gameManager;

    // Add renderer to DOM
    const renderer = gameManager.getRenderer();
    mountRef.current.appendChild(renderer.domElement);

    // Start the game
    gameManager.start();

    // Cleanup
    return () => {
      if (gameManagerRef.current) {
        gameManagerRef.current.dispose();
      }
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} style={{ width: "100vw", height: "100vh" }} />;
}
