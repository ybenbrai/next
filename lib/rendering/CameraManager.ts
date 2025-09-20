import * as THREE from "three";
import { CameraConfig } from "@/types/game.types";

export class CameraManager {
  private camera: THREE.PerspectiveCamera;
  private config: CameraConfig;

  constructor(config: CameraConfig) {
    this.config = config;
    this.camera = this.createCamera();
  }

  private createCamera(): THREE.PerspectiveCamera {
    const camera = new THREE.PerspectiveCamera(
      this.config.fov,
      window.innerWidth / window.innerHeight,
      this.config.near,
      this.config.far
    );

    camera.position.set(
      this.config.position.x,
      this.config.position.y,
      this.config.position.z
    );

    return camera;
  }

  public getCamera(): THREE.PerspectiveCamera {
    return this.camera;
  }

  public updateAspectRatio(): void {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
  }

  public lookAt(target: THREE.Vector3): void {
    this.camera.lookAt(target);
  }

  public dispose(): void {
    // Camera doesn't need disposal
  }
}
