import { PhysicsComponent } from './PhysicsSystem';
import { ColliderComponent } from './CollisionSystem';

export interface BaseEntity {
  id: string;
  x: number;
  y: number;
  type: string;
}

export interface Player extends BaseEntity, PhysicsComponent {
  type: 'player';
  health: number;
  isGrounded: boolean;
  airJumpsRemaining: number;
  facingRight: boolean;
  isAttacking: boolean;
}

export interface Enemy extends BaseEntity, PhysicsComponent {
  type: 'enemy';
  enemyType: string; // squirtle, charmander, bulbasaur
  health: number;
  maxHealth: number;
  patrolStart: number;
  patrolEnd: number;
  facingRight: boolean;
}

export interface Collectible extends BaseEntity {
  type: 'collectible';
  collectibleType: string; // berry, pokeball
  collected: boolean;
  value: number;
}

export interface Platform extends BaseEntity, ColliderComponent {
  type: 'platform';
  width: number;
  height: number;
}

export type GameEntity = Player | Enemy | Collectible | Platform;

export class EntitySystem {
  private entities: Map<string, GameEntity> = new Map();

  addEntity(entity: GameEntity): void {
    this.entities.set(entity.id, entity);
  }

  removeEntity(id: string): void {
    this.entities.delete(id);
  }

  getEntity<T extends GameEntity>(id: string): T | undefined {
    return this.entities.get(id) as T;
  }

  updateEntity(id: string, updates: Partial<GameEntity>): void {
    const entity = this.entities.get(id);
    if (entity) {
      this.entities.set(id, { ...entity, ...updates });
    }
  }

  getEntitiesByType<T extends GameEntity>(type: string): T[] {
    return Array.from(this.entities.values())
      .filter(entity => entity.type === type) as T[];
  }

  getPlayer(): Player | undefined {
    return this.getEntitiesByType<Player>('player')[0];
  }

  getEnemies(): Enemy[] {
    return this.getEntitiesByType<Enemy>('enemy');
  }

  getCollectibles(): Collectible[] {
    return this.getEntitiesByType<Collectible>('collectible');
  }

  getPlatforms(): Platform[] {
    return this.getEntitiesByType<Platform>('platform');
  }

  getAllEntities(): GameEntity[] {
    return Array.from(this.entities.values());
  }

  clear(): void {
    this.entities.clear();
  }

  // Factory methods for creating entities
  createPlayer(config: Partial<Omit<Player, 'type'>> & { id: string }): Player {
    const player: Player = {
      type: 'player',
      x: 2,
      y: 3,
      velocityX: 0,
      velocityY: 0,
      health: 100,
      isGrounded: false,
      airJumpsRemaining: 1,
      facingRight: true,
      isAttacking: false,
      ...config
    };
    this.addEntity(player);
    return player;
  }

  createEnemy(config: Partial<Omit<Enemy, 'type'>> & { id: string; enemyType: string }): Enemy {
    const enemy: Enemy = {
      type: 'enemy',
      x: 0,
      y: 0,
      velocityX: 0.5,
      velocityY: 0,
      health: 50,
      maxHealth: 50,
      patrolStart: -5,
      patrolEnd: 5,
      facingRight: true,
      ...config
    };
    this.addEntity(enemy);
    return enemy;
  }

  createCollectible(config: Partial<Omit<Collectible, 'type'>> & { id: string; collectibleType: string }): Collectible {
    const collectible: Collectible = {
      type: 'collectible',
      x: 0,
      y: 0,
      collected: false,
      value: 10,
      ...config
    };
    this.addEntity(collectible);
    return collectible;
  }

  createPlatform(config: Partial<Omit<Platform, 'type'>> & { id: string; width: number; height: number }): Platform {
    const platform: Platform = {
      type: 'platform',
      x: 0,
      y: 0,
      width: config.width,
      height: config.height,
      ...config
    };
    this.addEntity(platform);
    return platform;
  }
}