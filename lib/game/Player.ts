import * as THREE from "three";
import { RoundedBoxGeometry } from "three-stdlib";
import { GameObject, PlayerConfig, InputState } from "@/types/game.types";

export class Player implements GameObject {
  public id: string;
  public mesh: THREE.Mesh;
  public position: THREE.Vector3;
  public rotation: THREE.Euler;
  public scale: THREE.Vector3;

  private config: PlayerConfig;
  private inputState: InputState;

  constructor(config: PlayerConfig) {
    this.id = "player";
    this.config = config;
    this.inputState = {
      forward: false,
      backward: false,
      left: false,
      right: false,
    };

    this.mesh = this.createMesh();
    this.position = this.mesh.position;
    this.rotation = this.mesh.rotation;
    this.scale = this.mesh.scale;
  }

  private createMesh(): THREE.Mesh {
    const geometry = new RoundedBoxGeometry(
      this.config.size,
      this.config.size,
      this.config.size,
      4,
      0.1
    );

    const materials = this.createMaterials();
    const mesh = new THREE.Mesh(geometry, materials);

    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.position.y = this.config.minY;

    return mesh;
  }

  private createMaterials(): THREE.MeshStandardMaterial[] {
    const { metalness, roughness, emissiveIntensity } = this.config.materials;

    const colors = [
      0xff6b6b, // Red
      0x4ecdc4, // Teal
      0x45b7d1, // Blue
      0x96ceb4, // Green
      0xfeca57, // Yellow
      0xff9ff3, // Pink
    ];

    return colors.map(
      (color) =>
        new THREE.MeshStandardMaterial({
          color,
          metalness,
          roughness,
          emissive: color * emissiveIntensity,
        })
    );
  }

  public updateInput(inputState: InputState): void {
    this.inputState = inputState;
  }

  public update(deltaTime: number): void {
    this.handleMovement(deltaTime);
    this.handleRotation();
    this.constrainPosition();
  }

  private handleMovement(deltaTime: number): void {
    const speed = this.config.speed * deltaTime * 60; // Normalize for 60fps

    if (this.inputState.forward) {
      this.position.z -= speed;
    }
    if (this.inputState.backward) {
      this.position.z += speed;
    }
    if (this.inputState.left) {
      this.position.x -= speed;
    }
    if (this.inputState.right) {
      this.position.x += speed;
    }
  }

  private handleRotation(): void {
    const rotationSpeed = 0.05;

    if (this.inputState.forward) {
      this.rotation.x += rotationSpeed;
    }
    if (this.inputState.backward) {
      this.rotation.x -= rotationSpeed;
    }
    if (this.inputState.left) {
      this.rotation.z += rotationSpeed;
    }
    if (this.inputState.right) {
      this.rotation.z -= rotationSpeed;
    }
  }

  private constrainPosition(): void {
    // Keep above ground
    this.position.y = Math.max(this.position.y, this.config.minY);

    // Constrain to boundaries
    const boundary = this.config.boundary;
    this.position.x = Math.max(-boundary, Math.min(boundary, this.position.x));
    this.position.z = Math.max(-boundary, Math.min(boundary, this.position.z));
  }

  public dispose(): void {
    this.mesh.geometry.dispose();
    if (Array.isArray(this.mesh.material)) {
      this.mesh.material.forEach((material) => material.dispose());
    } else {
      this.mesh.material.dispose();
    }
  }
}
