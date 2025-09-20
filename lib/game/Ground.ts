import * as THREE from "three";
import { GameObject, GroundConfig } from "@/types/game.types";

export class Ground implements GameObject {
  public id: string;
  public mesh: THREE.Mesh;
  public position: THREE.Vector3;
  public rotation: THREE.Euler;
  public scale: THREE.Vector3;

  private config: GroundConfig;

  constructor(config: GroundConfig) {
    this.id = "ground";
    this.config = config;

    this.mesh = this.createMesh();
    this.position = this.mesh.position;
    this.rotation = this.mesh.rotation;
    this.scale = this.mesh.scale;
  }

  private createMesh(): THREE.Mesh {
    const geometry = new THREE.PlaneGeometry(
      this.config.size,
      this.config.size
    );
    const material = new THREE.MeshStandardMaterial({
      color: this.config.color,
      metalness: this.config.metalness,
      roughness: this.config.roughness,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.x = -Math.PI / 2;
    mesh.receiveShadow = true;

    return mesh;
  }

  public update(deltaTime: number): void {
    // Ground doesn't need updates
  }

  public dispose(): void {
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}
