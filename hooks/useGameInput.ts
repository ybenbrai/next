import { useEffect, useRef } from "react";
import { GAME_CONSTANTS } from "@/constants/game.constants";

/**
 * Input state interface
 */
export interface InputState {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
}

/**
 * Custom hook for managing game input
 * Handles keyboard input and provides input state
 */
export const useGameInput = () => {
  const inputStateRef = useRef<InputState>({
    forward: false,
    backward: false,
    left: false,
    right: false,
  });

  useEffect(() => {
    // Handle key down events
    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key as string;

      if (GAME_CONSTANTS.INPUT.KEYS.FORWARD.includes(key as any)) {
        inputStateRef.current.forward = true;
      }
      if (GAME_CONSTANTS.INPUT.KEYS.BACKWARD.includes(key as any)) {
        inputStateRef.current.backward = true;
      }
      if (GAME_CONSTANTS.INPUT.KEYS.LEFT.includes(key as any)) {
        inputStateRef.current.left = true;
      }
      if (GAME_CONSTANTS.INPUT.KEYS.RIGHT.includes(key as any)) {
        inputStateRef.current.right = true;
      }
    };

    // Handle key up events
    const handleKeyUp = (event: KeyboardEvent) => {
      const key = event.key as string;

      if (GAME_CONSTANTS.INPUT.KEYS.FORWARD.includes(key as any)) {
        inputStateRef.current.forward = false;
      }
      if (GAME_CONSTANTS.INPUT.KEYS.BACKWARD.includes(key as any)) {
        inputStateRef.current.backward = false;
      }
      if (GAME_CONSTANTS.INPUT.KEYS.LEFT.includes(key as any)) {
        inputStateRef.current.left = false;
      }
      if (GAME_CONSTANTS.INPUT.KEYS.RIGHT.includes(key as any)) {
        inputStateRef.current.right = false;
      }
    };

    // Add event listeners
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    // Cleanup
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  // Get current input state
  const getInputState = (): InputState => {
    return { ...inputStateRef.current };
  };

  // Check if specific input is active
  const isInputActive = (input: keyof InputState): boolean => {
    return inputStateRef.current[input];
  };

  return {
    getInputState,
    isInputActive,
  };
};
