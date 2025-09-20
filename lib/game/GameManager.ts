import * as THREE from "three";
import { GameState, GameObject } from "@/types/game.types";
import { InputManager } from "@/lib/input/InputManager";
import { RendererManager } from "@/lib/rendering/RendererManager";
import { CameraManager } from "@/lib/rendering/CameraManager";
import { LightingManager } from "@/lib/rendering/LightingManager";
import { Player } from "@/lib/game/Player";
import { Ground } from "@/lib/game/Ground";
import { GridHelper } from "@/lib/game/GridHelper";
import { gameConfig } from "@/config/game.config";

export class GameManager {
  private scene: THREE.Scene;
  private gameState: GameState;
  private inputManager: InputManager;
  private rendererManager: RendererManager;
  private cameraManager: CameraManager;
  private lightingManager: LightingManager;
  private gameObjects: Map<string, GameObject>;
  private player: Player;
  private animationId: number | null = null;

  constructor() {
    this.scene = new THREE.Scene();
    this.gameState = {
      isRunning: false,
      deltaTime: 0,
      lastTime: 0,
      input: {
        forward: false,
        backward: false,
        left: false,
        right: false,
      },
    };

    this.inputManager = new InputManager();
    this.rendererManager = new RendererManager(gameConfig.renderer);
    this.cameraManager = new CameraManager(gameConfig.camera);
    this.lightingManager = new LightingManager(gameConfig.lighting);
    this.gameObjects = new Map();

    this.initializeGame();
  }

  private initializeGame(): void {
    // Create game objects
    this.player = new Player(gameConfig.player);
    const ground = new Ground(gameConfig.ground);
    const grid = new GridHelper(gameConfig.grid);

    // Add to scene
    this.scene.add(this.player.mesh);
    this.scene.add(ground.mesh);
    this.scene.add(grid.mesh);

    // Add to game objects map
    this.gameObjects.set(this.player.id, this.player);
    this.gameObjects.set(ground.id, ground);
    this.gameObjects.set(grid.id, grid);

    // Setup lighting
    this.lightingManager.addToScene(this.scene);

    // Setup camera
    this.cameraManager.lookAt(this.player.position);

    // Setup resize handler
    window.addEventListener("resize", this.handleResize.bind(this));
  }

  public start(): void {
    this.gameState.isRunning = true;
    this.gameState.lastTime = performance.now();
    this.animate();
  }

  public stop(): void {
    this.gameState.isRunning = false;
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
  }

  private animate(): void {
    if (!this.gameState.isRunning) return;

    this.animationId = requestAnimationFrame(this.animate.bind(this));

    // Calculate delta time
    const currentTime = performance.now();
    this.gameState.deltaTime = (currentTime - this.gameState.lastTime) / 1000;
    this.gameState.lastTime = currentTime;

    // Update input
    this.gameState.input = this.inputManager.getInputState();
    this.player.updateInput(this.gameState.input);

    // Update game objects
    this.gameObjects.forEach((gameObject) => {
      gameObject.update(this.gameState.deltaTime);
    });

    // Render
    this.rendererManager.render(this.scene, this.cameraManager.getCamera());
  }

  private handleResize(): void {
    this.cameraManager.updateAspectRatio();
    this.rendererManager.handleResize();
  }

  public getRenderer(): THREE.WebGLRenderer {
    return this.rendererManager.getRenderer();
  }

  public dispose(): void {
    this.stop();

    // Dispose game objects
    this.gameObjects.forEach((gameObject) => {
      gameObject.dispose();
    });

    // Dispose managers
    this.inputManager.dispose();
    this.rendererManager.dispose();
    this.cameraManager.dispose();
    this.lightingManager.dispose();

    // Remove event listeners
    window.removeEventListener("resize", this.handleResize.bind(this));
  }
}
