import * as THREE from "three";
import { RendererConfig } from "@/types/game.types";

export class RendererManager {
  private renderer: THREE.WebGLRenderer;
  private config: RendererConfig;

  constructor(config: RendererConfig) {
    this.config = config;
    this.renderer = this.createRenderer();
  }

  private createRenderer(): THREE.WebGLRenderer {
    const renderer = new THREE.WebGLRenderer({
      antialias: this.config.antialias,
    });

    renderer.setSize(window.innerWidth, window.innerHeight);

    if (this.config.shadows) {
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }

    return renderer;
  }

  public getRenderer(): THREE.WebGLRenderer {
    return this.renderer;
  }

  public render(scene: THREE.Scene, camera: THREE.Camera): void {
    this.renderer.render(scene, camera);
  }

  public setSize(width: number, height: number): void {
    this.renderer.setSize(width, height);
  }

  public handleResize(): void {
    this.setSize(window.innerWidth, window.innerHeight);
  }

  public dispose(): void {
    this.renderer.dispose();
  }
}
