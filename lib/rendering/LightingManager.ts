import * as THREE from "three";
import { LightingConfig } from "@/types/game.types";

export class LightingManager {
  private ambientLight: THREE.AmbientLight;
  private directionalLight: THREE.DirectionalLight;
  private config: LightingConfig;

  constructor(config: LightingConfig) {
    this.config = config;
    this.ambientLight = this.createAmbientLight();
    this.directionalLight = this.createDirectionalLight();
  }

  private createAmbientLight(): THREE.AmbientLight {
    const light = new THREE.AmbientLight(
      this.config.ambient.color,
      this.config.ambient.intensity
    );
    return light;
  }

  private createDirectionalLight(): THREE.DirectionalLight {
    const light = new THREE.DirectionalLight(
      this.config.directional.color,
      this.config.directional.intensity
    );

    light.position.set(
      this.config.directional.position.x,
      this.config.directional.position.y,
      this.config.directional.position.z
    );

    light.castShadow = true;
    light.shadow.mapSize.width = 2048;
    light.shadow.mapSize.height = 2048;
    light.shadow.camera.near = 0.5;
    light.shadow.camera.far = 50;
    light.shadow.camera.left = -10;
    light.shadow.camera.right = 10;
    light.shadow.camera.top = 10;
    light.shadow.camera.bottom = -10;

    return light;
  }

  public addToScene(scene: THREE.Scene): void {
    scene.add(this.ambientLight);
    scene.add(this.directionalLight);
  }

  public dispose(): void {
    // Lights don't need disposal
  }
}
