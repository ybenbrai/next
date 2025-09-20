import * as THREE from "three";

/**
 * Base entity interface for all game objects
 * This provides a common structure for all game entities
 */
export interface GameEntity {
  id: string;
  mesh: THREE.Mesh;
  position: THREE.Vector3;
  rotation: THREE.Euler;
  scale: THREE.Vector3;
  isActive: boolean;

  // Lifecycle methods
  update(deltaTime: number): void;
  dispose(): void;
  setActive(active: boolean): void;
}

/**
 * Player entity interface
 * Extends base entity with player-specific properties
 */
export interface PlayerEntity extends GameEntity {
  speed: number;
  health: number;
  maxHealth: number;

  // Player-specific methods
  move(direction: THREE.Vector3, deltaTime: number): void;
  takeDamage(amount: number): void;
  heal(amount: number): void;
}

/**
 * Enemy entity interface
 * Extends base entity with enemy-specific properties
 */
export interface EnemyEntity extends GameEntity {
  health: number;
  maxHealth: number;
  damage: number;
  speed: number;
  attackRange: number;

  // Enemy-specific methods
  attack(target: PlayerEntity): void;
  takeDamage(amount: number): void;
  die(): void;
}

/**
 * Item entity interface
 * Extends base entity with item-specific properties
 */
export interface ItemEntity extends GameEntity {
  itemType: ItemType;
  value: number;
  isCollectible: boolean;

  // Item-specific methods
  collect(): void;
  use(): void;
}

/**
 * Obstacle entity interface
 * Extends base entity with obstacle-specific properties
 */
export interface ObstacleEntity extends GameEntity {
  isSolid: boolean;
  damage: number;

  // Obstacle-specific methods
  onCollision(entity: GameEntity): void;
}

/**
 * Item types enum
 */
export enum ItemType {
  HEALTH = "health",
  WEAPON = "weapon",
  POWERUP = "powerup",
  KEY = "key",
  COIN = "coin",
}

/**
 * Entity manager interface
 * Manages all entities in the game
 */
export interface EntityManager {
  entities: Map<string, GameEntity>;
  players: Map<string, PlayerEntity>;
  enemies: Map<string, EnemyEntity>;
  items: Map<string, ItemEntity>;
  obstacles: Map<string, ObstacleEntity>;

  // Entity management methods
  addEntity(entity: GameEntity): void;
  removeEntity(id: string): void;
  getEntity(id: string): GameEntity | undefined;
  updateAllEntities(deltaTime: number): void;
  disposeAllEntities(): void;
}

/**
 * Physics body interface
 * For entities that need physics simulation
 */
export interface PhysicsBody {
  velocity: THREE.Vector3;
  acceleration: THREE.Vector3;
  mass: number;
  friction: number;
  bounce: number;

  // Physics methods
  applyForce(force: THREE.Vector3): void;
  applyImpulse(impulse: THREE.Vector3): void;
  updatePhysics(deltaTime: number): void;
}

/**
 * Collision detection interface
 */
export interface CollisionDetector {
  checkCollision(entity1: GameEntity, entity2: GameEntity): boolean;
  checkCollisionWithPoint(entity: GameEntity, point: THREE.Vector3): boolean;
  checkCollisionWithBox(entity: GameEntity, box: THREE.Box3): boolean;
  getCollisionResponse(entity1: GameEntity, entity2: GameEntity): THREE.Vector3;
}
