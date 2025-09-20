import * as THREE from "three";
import { RoundedBoxGeometry } from "three-stdlib";
import { GAME_CONSTANTS } from "@/constants/game.constants";
import {
  GameEntity,
  PlayerEntity,
  EnemyEntity,
  ItemEntity,
  ObstacleEntity,
  ItemType,
} from "@/types/entity.types";

/**
 * Entity Factory
 * Creates game entities with consistent structure and configuration
 * This makes it easy to add new entities and maintain consistency
 */

/**
 * Create a player entity
 */
export const createPlayerEntity = (id: string = "player"): PlayerEntity => {
  const geometry = new RoundedBoxGeometry(
    GAME_CONSTANTS.PLAYER.SIZE,
    GAME_CONSTANTS.PLAYER.SIZE,
    GAME_CONSTANTS.PLAYER.SIZE,
    4,
    0.1
  );

  const materials = GAME_CONSTANTS.PLAYER.COLORS.map(
    (color) =>
      new THREE.MeshStandardMaterial({
        color,
        metalness: GAME_CONSTANTS.PLAYER.MATERIALS.METALNESS,
        roughness: GAME_CONSTANTS.PLAYER.MATERIALS.ROUGHNESS,
        emissive: color * GAME_CONSTANTS.PLAYER.MATERIALS.EMISSIVE_INTENSITY,
      })
  );

  const mesh = new THREE.Mesh(geometry, materials);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.position.y = GAME_CONSTANTS.PLAYER.MIN_Y;

  return {
    id,
    mesh,
    position: mesh.position,
    rotation: mesh.rotation,
    scale: mesh.scale,
    isActive: true,
    speed: GAME_CONSTANTS.PLAYER.SPEED,
    health: 100,
    maxHealth: 100,

    update(deltaTime: number) {
      // Player update logic handled by useGamePlayer hook
    },

    move(direction: THREE.Vector3, deltaTime: number) {
      const movement = direction
        .clone()
        .multiplyScalar(this.speed * deltaTime * 60);
      this.position.add(movement);
    },

    takeDamage(amount: number) {
      this.health = Math.max(0, this.health - amount);
    },

    heal(amount: number) {
      this.health = Math.min(this.maxHealth, this.health + amount);
    },

    setActive(active: boolean) {
      this.isActive = active;
      this.mesh.visible = active;
    },

    dispose() {
      this.mesh.geometry.dispose();
      if (Array.isArray(this.mesh.material)) {
        this.mesh.material.forEach((material) => material.dispose());
      } else {
        this.mesh.material.dispose();
      }
    },
  };
};

/**
 * Create an enemy entity
 */
export const createEnemyEntity = (
  id: string,
  position: THREE.Vector3 = new THREE.Vector3(),
  health: number = 50,
  damage: number = 10,
  speed: number = 0.05
): EnemyEntity => {
  const geometry = new THREE.BoxGeometry(0.8, 0.8, 0.8);
  const material = new THREE.MeshStandardMaterial({
    color: 0xff0000,
    metalness: 0.5,
    roughness: 0.5,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.copy(position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  return {
    id,
    mesh,
    position: mesh.position,
    rotation: mesh.rotation,
    scale: mesh.scale,
    isActive: true,
    health,
    maxHealth: health,
    damage,
    speed,
    attackRange: 2,

    update(deltaTime: number) {
      // Enemy AI logic would go here
    },

    attack(target: PlayerEntity) {
      if (this.position.distanceTo(target.position) <= this.attackRange) {
        target.takeDamage(this.damage);
      }
    },

    takeDamage(amount: number) {
      this.health = Math.max(0, this.health - amount);
      if (this.health <= 0) {
        this.die();
      }
    },

    die() {
      this.setActive(false);
    },

    setActive(active: boolean) {
      this.isActive = active;
      this.mesh.visible = active;
    },

    dispose() {
      this.mesh.geometry.dispose();
      if (Array.isArray(this.mesh.material)) {
        this.mesh.material.forEach((material) => material.dispose());
      } else {
        this.mesh.material.dispose();
      }
    },
  };
};

/**
 * Create an item entity
 */
export const createItemEntity = (
  id: string,
  itemType: ItemType,
  position: THREE.Vector3 = new THREE.Vector3(),
  value: number = 1
): ItemEntity => {
  const geometry = new THREE.SphereGeometry(0.3, 8, 6);
  const material = new THREE.MeshStandardMaterial({
    color: getItemColor(itemType),
    metalness: 0.3,
    roughness: 0.7,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.copy(position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  return {
    id,
    mesh,
    position: mesh.position,
    rotation: mesh.rotation,
    scale: mesh.scale,
    isActive: true,
    itemType,
    value,
    isCollectible: true,

    update(deltaTime: number) {
      // Item animation (e.g., floating, rotating)
      this.mesh.rotation.y += deltaTime;
      this.mesh.position.y += Math.sin(Date.now() * 0.003) * 0.001;
    },

    collect() {
      this.setActive(false);
    },

    use() {
      // Item usage logic
    },

    setActive(active: boolean) {
      this.isActive = active;
      this.mesh.visible = active;
    },

    dispose() {
      this.mesh.geometry.dispose();
      if (Array.isArray(this.mesh.material)) {
        this.mesh.material.forEach((material) => material.dispose());
      } else {
        this.mesh.material.dispose();
      }
    },
  };
};

/**
 * Create an obstacle entity
 */
export const createObstacleEntity = (
  id: string,
  position: THREE.Vector3 = new THREE.Vector3(),
  size: THREE.Vector3 = new THREE.Vector3(1, 1, 1),
  isSolid: boolean = true,
  damage: number = 0
): ObstacleEntity => {
  const geometry = new THREE.BoxGeometry(size.x, size.y, size.z);
  const material = new THREE.MeshStandardMaterial({
    color: 0x8b4513,
    metalness: 0.2,
    roughness: 0.8,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.copy(position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  return {
    id,
    mesh,
    position: mesh.position,
    rotation: mesh.rotation,
    scale: mesh.scale,
    isActive: true,
    isSolid,
    damage,

    update(deltaTime: number) {
      // Obstacle update logic
    },

    onCollision(entity: GameEntity) {
      if (this.damage > 0) {
        // Handle damage to colliding entity
      }
    },

    setActive(active: boolean) {
      this.isActive = active;
      this.mesh.visible = active;
    },

    dispose() {
      this.mesh.geometry.dispose();
      if (Array.isArray(this.mesh.material)) {
        this.mesh.material.forEach((material) => material.dispose());
      } else {
        this.mesh.material.dispose();
      }
    },
  };
};

/**
 * Get color for item type
 */
const getItemColor = (itemType: ItemType): number => {
  switch (itemType) {
    case ItemType.HEALTH:
      return 0x00ff00; // Green
    case ItemType.WEAPON:
      return 0xff0000; // Red
    case ItemType.POWERUP:
      return 0xffff00; // Yellow
    case ItemType.KEY:
      return 0xffa500; // Orange
    case ItemType.COIN:
      return 0xffd700; // Gold
    default:
      return 0xffffff; // White
  }
};
