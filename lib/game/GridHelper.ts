import * as THREE from "three";
import { GameObject, GridConfig } from "@/types/game.types";

export class GridHelper implements GameObject {
  public id: string;
  public mesh: THREE.GridHelper;
  public position: THREE.Vector3;
  public rotation: THREE.Euler;
  public scale: THREE.Vector3;

  private config: GridConfig;

  constructor(config: GridConfig) {
    this.id = "grid";
    this.config = config;

    this.mesh = this.createMesh();
    this.position = new THREE.Vector3(0, 0.01, 0); // Slightly above ground
    this.rotation = new THREE.Euler(0, 0, 0);
    this.scale = new THREE.Vector3(1, 1, 1);
  }

  private createMesh(): THREE.GridHelper {
    const gridHelper = new THREE.GridHelper(
      this.config.size,
      this.config.divisions,
      this.config.color,
      this.config.color
    );

    return gridHelper;
  }

  public update(deltaTime: number): void {
    // Grid doesn't need updates
  }

  public dispose(): void {
    // GridHelper doesn't need disposal
  }
}
