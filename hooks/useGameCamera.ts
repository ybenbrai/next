import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GAME_CONSTANTS } from "@/constants/game.constants";

/**
 * Custom hook for managing game camera
 * Handles camera setup, mouse controls, and following behavior
 */
export const useGameCamera = () => {
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const isPointerLockedRef = useRef(false);
  const yawRef = useRef(0);
  const pitchRef = useRef(0);
  const returnToCenterTimerRef = useRef(0);
  const isReturningToCenterRef = useRef(false);

  useEffect(() => {
    // Initialize camera
    const initCamera = () => {
      const camera = new THREE.PerspectiveCamera(
        GAME_CONSTANTS.CAMERA.FOV,
        window.innerWidth / window.innerHeight,
        GAME_CONSTANTS.CAMERA.NEAR,
        GAME_CONSTANTS.CAMERA.FAR
      );

      camera.position.set(
        GAME_CONSTANTS.CAMERA.FOLLOW_OFFSET.x,
        GAME_CONSTANTS.CAMERA.FOLLOW_OFFSET.y,
        GAME_CONSTANTS.CAMERA.FOLLOW_OFFSET.z
      );

      cameraRef.current = camera;
      return camera;
    };

    // Setup mouse controls
    const setupMouseControls = () => {
      const handleClick = () => {
        if (!isPointerLockedRef.current) {
          document.body.requestPointerLock();
        }
      };

      const handlePointerLockChange = () => {
        isPointerLockedRef.current =
          document.pointerLockElement === document.body;

        if (isPointerLockedRef.current) {
          document.body.style.cursor = "none";
        } else {
          document.body.style.cursor = "default";
        }
      };

      const handlePointerLockError = () => {
        console.warn("Pointer lock failed");
        isPointerLockedRef.current = false;
        document.body.style.cursor = "default";
      };

      const handleMouseMove = (event: MouseEvent) => {
        if (!isPointerLockedRef.current) return;

        const deltaX = event.movementX || 0;
        const deltaY = event.movementY || 0;

        yawRef.current -= deltaX * GAME_CONSTANTS.CAMERA.MOUSE_SENSITIVITY;
        pitchRef.current -= deltaY * GAME_CONSTANTS.CAMERA.MOUSE_SENSITIVITY;

        // Clamp pitch to prevent over-rotation (like GTA camera)
        // Limit vertical look to a reasonable range (not too high or too low)
        const maxPitch = GAME_CONSTANTS.CAMERA.PITCH_LIMITS.MAX_UP;
        const minPitch = GAME_CONSTANTS.CAMERA.PITCH_LIMITS.MAX_DOWN;
        pitchRef.current = Math.max(
          minPitch,
          Math.min(maxPitch, pitchRef.current)
        );

        // Reset return to center timer
        returnToCenterTimerRef.current = 0;
        isReturningToCenterRef.current = false;
      };

      // Add event listeners
      window.addEventListener("click", handleClick);
      document.addEventListener("pointerlockchange", handlePointerLockChange);
      document.addEventListener("pointerlockerror", handlePointerLockError);
      document.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("contextmenu", (e) => e.preventDefault());

      // Return cleanup function
      return () => {
        window.removeEventListener("click", handleClick);
        document.removeEventListener(
          "pointerlockchange",
          handlePointerLockChange
        );
        document.removeEventListener(
          "pointerlockerror",
          handlePointerLockError
        );
        document.removeEventListener("mousemove", handleMouseMove);
      };
    };

    // Initialize
    initCamera();
    const cleanup = setupMouseControls();

    return cleanup;
  }, []);

  // Update camera to follow target with car rotation
  const updateCameraFollow = (
    targetPosition: THREE.Vector3,
    targetRotation?: number
  ) => {
    if (!cameraRef.current) return;

    // Handle return to center
    updateReturnToCenter();

    // Calculate rotated offset with car rotation
    const carRotation = targetRotation || 0;
    const rotatedOffset = getRotatedOffset(carRotation);
    const desiredPosition = new THREE.Vector3(
      targetPosition.x + rotatedOffset.x,
      targetPosition.y + rotatedOffset.y,
      targetPosition.z + rotatedOffset.z
    );

    // Smoothly interpolate camera position
    cameraRef.current.position.lerp(
      desiredPosition,
      GAME_CONSTANTS.CAMERA.FOLLOW_SMOOTHNESS
    );

    // Look at target with mouse rotation applied
    // Prevent looking below ground level and keep distance from player
    const lookAtDistance = 5; // Distance to look ahead of player
    const lookAtY = Math.max(
      GAME_CONSTANTS.CAMERA.GROUND_LEVEL + 0.5, // Add small buffer above ground
      targetPosition.y + Math.sin(pitchRef.current) * lookAtDistance
    );

    // Look ahead in the direction the car is facing, with mouse offset
    const lookAtX =
      targetPosition.x +
      Math.sin(carRotation + yawRef.current) * lookAtDistance;
    const lookAtZ =
      targetPosition.z +
      Math.cos(carRotation + yawRef.current) * lookAtDistance;

    const lookAtTarget = new THREE.Vector3(lookAtX, lookAtY, lookAtZ);
    cameraRef.current.lookAt(lookAtTarget);
  };

  // Get rotated offset based on mouse rotation and car rotation
  const getRotatedOffset = (carRotation: number = 0) => {
    const rotatedOffset = new THREE.Vector3();

    // Combine car rotation with mouse rotation for proper following
    const totalYaw = carRotation + yawRef.current;

    // Apply yaw rotation (horizontal) - camera follows behind the car
    rotatedOffset.x =
      GAME_CONSTANTS.CAMERA.FOLLOW_OFFSET.x * Math.cos(totalYaw) +
      GAME_CONSTANTS.CAMERA.FOLLOW_OFFSET.z * Math.sin(totalYaw);
    rotatedOffset.z =
      -GAME_CONSTANTS.CAMERA.FOLLOW_OFFSET.x * Math.sin(totalYaw) +
      GAME_CONSTANTS.CAMERA.FOLLOW_OFFSET.z * Math.cos(totalYaw);

    // Apply pitch rotation (vertical)
    const cosPitch = Math.cos(pitchRef.current);
    const sinPitch = Math.sin(pitchRef.current);

    rotatedOffset.y =
      GAME_CONSTANTS.CAMERA.FOLLOW_OFFSET.y * cosPitch -
      rotatedOffset.z * sinPitch;
    rotatedOffset.z =
      GAME_CONSTANTS.CAMERA.FOLLOW_OFFSET.y * sinPitch +
      rotatedOffset.z * cosPitch;

    return rotatedOffset;
  };

  // Update return to center behavior
  const updateReturnToCenter = () => {
    // Always increment timer when not moving
    returnToCenterTimerRef.current += 16; // Assuming 60fps

    // Start returning to center after delay
    if (
      returnToCenterTimerRef.current >=
      GAME_CONSTANTS.CAMERA.RETURN_TO_CENTER_DELAY
    ) {
      isReturningToCenterRef.current = true;

      // Smoothly return to center position
      const returnSpeed = 0.02;
      yawRef.current = THREE.MathUtils.lerp(yawRef.current, 0, returnSpeed);
      pitchRef.current = THREE.MathUtils.lerp(pitchRef.current, 0, returnSpeed);

      // Stop returning when close enough to center
      if (
        Math.abs(yawRef.current) < 0.01 &&
        Math.abs(pitchRef.current) < 0.01
      ) {
        yawRef.current = 0;
        pitchRef.current = 0;
        isReturningToCenterRef.current = false;
        returnToCenterTimerRef.current = 0;
      }
    }
  };

  // Handle window resize
  const handleResize = () => {
    if (cameraRef.current) {
      cameraRef.current.aspect = window.innerWidth / window.innerHeight;
      cameraRef.current.updateProjectionMatrix();
    }
  };

  return {
    camera: cameraRef,
    updateCameraFollow,
    handleResize,
  };
};
