import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three-stdlib";
import { GAME_CONSTANTS } from "@/constants/game.constants";
import { InputState } from "./useGameInput";

/**
 * Custom hook for managing game player
 * Handles player creation, movement, and updates
 */
export const useGamePlayer = () => {
  const playerRef = useRef<THREE.Mesh | null>(null);
  const inputStateRef = useRef<InputState>({
    forward: false,
    backward: false,
    left: false,
    right: false,
  });

  useEffect(() => {
    // Create player mesh
    const createPlayer = () => {
      const geometry = new RoundedBoxGeometry(
        GAME_CONSTANTS.PLAYER.SIZE,
        GAME_CONSTANTS.PLAYER.SIZE,
        GAME_CONSTANTS.PLAYER.SIZE,
        4,
        0.1
      );

      // Create different colored materials for each face
      const faceColors = [
        0xff0000, // Red - Front face
        0x00ff00, // Green - Back face
        0x0000ff, // Blue - Right face
        0xffff00, // Yellow - Left face
        0xff00ff, // Magenta - Top face
        0x00ffff, // Cyan - Bottom face
      ];

      const materials = faceColors.map(
        (color) =>
          new THREE.MeshStandardMaterial({
            color,
            metalness: GAME_CONSTANTS.PLAYER.MATERIALS.METALNESS,
            roughness: GAME_CONSTANTS.PLAYER.MATERIALS.ROUGHNESS,
            emissive:
              color * GAME_CONSTANTS.PLAYER.MATERIALS.EMISSIVE_INTENSITY,
          })
      );

      const player = new THREE.Mesh(geometry, materials);
      player.castShadow = true;
      player.receiveShadow = true;

      // Position cube flat on ground (half the height above ground)
      const halfHeight = GAME_CONSTANTS.PLAYER.SIZE / 2;
      player.position.y = GAME_CONSTANTS.CAMERA.GROUND_LEVEL + halfHeight;

      // Keep cube flat on ground - no initial rotation
      player.rotation.set(0, 0, 0);

      playerRef.current = player;
      return player;
    };

    createPlayer();

    // Cleanup
    return () => {
      if (playerRef.current) {
        playerRef.current.geometry.dispose();
        if (Array.isArray(playerRef.current.material)) {
          playerRef.current.material.forEach((material) => material.dispose());
        } else {
          playerRef.current.material.dispose();
        }
      }
    };
  }, []);

  // Update player input
  const updatePlayerInput = (inputState: InputState) => {
    inputStateRef.current = inputState;
  };

  // Update player position and rotation
  const updatePlayer = (deltaTime: number) => {
    if (!playerRef.current) return;

    const player = playerRef.current;
    const input = inputStateRef.current;

    // Car physics constants
    const speed = GAME_CONSTANTS.PLAYER.SPEED * deltaTime * 60; // Normalize for 60fps
    const turnSpeed = 2.0; // How fast the car turns

    // Handle forward/backward movement (always in the direction the car is facing)
    if (input.forward) {
      player.position.x -= Math.sin(player.rotation.y) * speed;
      player.position.z -= Math.cos(player.rotation.y) * speed;
    }
    if (input.backward) {
      player.position.x += Math.sin(player.rotation.y) * speed;
      player.position.z += Math.cos(player.rotation.y) * speed;
    }

    // Handle steering (left/right turns the car, like a real car)
    if (input.left) {
      player.rotation.y += turnSpeed * deltaTime;
    }
    if (input.right) {
      player.rotation.y -= turnSpeed * deltaTime;
    }

    // Apply constraints
    applyPlayerConstraints(player);
  };

  // Apply physics constraints to player
  const applyPlayerConstraints = (player: THREE.Mesh) => {
    // Keep cube flat on ground (half height above ground level)
    const halfHeight = GAME_CONSTANTS.PLAYER.SIZE / 2;
    player.position.y = GAME_CONSTANTS.CAMERA.GROUND_LEVEL + halfHeight;

    // Keep cube flat on ground but allow Y-axis rotation (car turning)
    player.rotation.x = 0; // No pitch
    player.rotation.z = 0; // No roll
    // Y rotation is allowed for car-like turning

    // Constrain to boundaries
    const boundary = GAME_CONSTANTS.PLAYER.BOUNDARY;
    player.position.x = Math.max(
      -boundary,
      Math.min(boundary, player.position.x)
    );
    player.position.z = Math.max(
      -boundary,
      Math.min(boundary, player.position.z)
    );
  };

  // Get player position
  const getPlayerPosition = (): THREE.Vector3 => {
    return playerRef.current?.position || new THREE.Vector3();
  };

  // Get player mesh for adding to scene
  const getPlayerMesh = (): THREE.Mesh | null => {
    return playerRef.current;
  };

  return {
    getPlayerMesh,
    updatePlayerInput,
    updatePlayer,
    getPlayerPosition,
  };
};
