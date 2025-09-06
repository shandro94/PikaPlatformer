import { PhysicsSystem, PhysicsConfig } from './PhysicsSystem';
import { CollisionSystem } from './CollisionSystem';
import { InputSystem, InputState } from './InputSystem';
import { EntitySystem, Player, Enemy, Collectible, Platform } from './EntitySystem';

export type GameState = 'menu' | 'playing' | 'gameOver';

export interface GameSystemConfig {
  physics: PhysicsConfig;
  playerSize: { width: number; height: number };
  enemySize: { width: number; height: number };
  collectibleSize: { width: number; height: number };
  scoreValues: { [key: string]: number };
}

export interface GameSystemCallbacks {
  onScoreChange?: (score: number) => void;
  onGameStateChange?: (state: GameState) => void;
  onPlayerHealthChange?: (health: number) => void;
  onEnemyDefeated?: (enemyId: string) => void;
  onCollectibleCollected?: (collectibleId: string) => void;
  onAudioEvent?: (event: 'hit' | 'success') => void;
}

export class GameSystem {
  private physics: PhysicsSystem;
  private collision: CollisionSystem;
  private input: InputSystem;
  private entities: EntitySystem;
  private config: GameSystemConfig;
  private callbacks: GameSystemCallbacks;
  
  private gameState: GameState = 'menu';
  private score: number = 0;
  private camera: { x: number; y: number } = { x: 0, y: 0 };

  constructor(config: GameSystemConfig, callbacks: GameSystemCallbacks = {}) {
    this.physics = new PhysicsSystem(config.physics);
    this.collision = new CollisionSystem();
    this.input = new InputSystem();
    this.entities = new EntitySystem();
    this.config = config;
    this.callbacks = callbacks;
  }

  update(delta: number, inputState: InputState): void {
    if (this.gameState !== 'playing') return;

    const player = this.entities.getPlayer();
    if (!player) return;

    // Process input
    const inputResult = this.input.processInput(inputState, {
      onJumpPressed: () => this.handleJump(player),
      onAttackPressed: () => this.handleAttack(player)
    });

    // Update player movement
    let updatedPlayer: Player = this.physics.applyMovement(player, inputResult.movement) as Player;
    
    // Update facing direction
    if (inputResult.movement === 'left') {
      updatedPlayer.facingRight = false;
    } else if (inputResult.movement === 'right') {
      updatedPlayer.facingRight = true;
    }

    // Apply physics
    const physicsResult = this.physics.updatePhysics(updatedPlayer, delta);
    updatedPlayer = { ...updatedPlayer, ...physicsResult };

    // Handle platform collisions
    const platforms = this.entities.getPlatforms();
    const collisionResult = this.collision.checkPlatformCollisions(
      { ...updatedPlayer, width: this.config.playerSize.width, height: this.config.playerSize.height },
      platforms,
      updatedPlayer.velocityY,
      player.y
    );

    if (collisionResult.hasCollision && collisionResult.correctedY !== undefined) {
      updatedPlayer.y = collisionResult.correctedY;
      updatedPlayer.velocityY = 0;
      updatedPlayer.isGrounded = true;
      updatedPlayer.airJumpsRemaining = 1; // Reset air jumps when grounded
    } else {
      updatedPlayer.isGrounded = false;
    }

    // Update attack state
    updatedPlayer.isAttacking = inputResult.attackPressed;

    // Update player entity
    this.entities.updateEntity(player.id, updatedPlayer);

    // Update enemies
    this.updateEnemies(delta);

    // Handle collisions
    this.handleCollisions();

    // Update camera
    this.updateCamera(updatedPlayer);
  }

  private handleJump(player: Player): void {
    let updatedPlayer = player;
    
    if (player.isGrounded) {
      updatedPlayer = this.physics.applyJump(player, 'ground');
    } else if (player.airJumpsRemaining > 0) {
      updatedPlayer = this.physics.applyJump(player, 'air');
    }
    
    if (updatedPlayer !== player) {
      this.entities.updateEntity(player.id, updatedPlayer);
    }
  }

  private handleAttack(player: Player): void {
    if (!player.isAttacking) {
      this.entities.updateEntity(player.id, { isAttacking: true });
    }
  }

  private updateEnemies(delta: number): void {
    const enemies = this.entities.getEnemies();
    
    enemies.forEach(enemy => {
      // Simple patrol AI
      let newX = enemy.x + enemy.velocityX * delta;
      let newVelocityX = enemy.velocityX;
      let facingRight = enemy.facingRight;

      // Reverse direction at patrol boundaries
      if (newX <= enemy.patrolStart || newX >= enemy.patrolEnd) {
        newVelocityX = -newVelocityX;
        facingRight = newVelocityX > 0;
      }

      this.entities.updateEntity(enemy.id, {
        x: newX,
        velocityX: newVelocityX,
        facingRight
      });
    });
  }

  private handleCollisions(): void {
    const player = this.entities.getPlayer();
    if (!player) return;

    const enemies = this.entities.getEnemies();
    const collectibles = this.entities.getCollectibles().filter(c => !c.collected);

    // Player vs Enemy collisions (attack)
    if (player.isAttacking) {
      enemies.forEach(enemy => {
        if (this.collision.isInRange(player.x, player.y, enemy.x, enemy.y, 2)) {
          const newHealth = enemy.health - 20;
          this.callbacks.onAudioEvent?.('hit');
          
          if (newHealth <= 0) {
            this.entities.removeEntity(enemy.id);
            this.addScore(this.config.scoreValues.ENEMY_DEFEAT || 25);
            this.callbacks.onEnemyDefeated?.(enemy.id);
            this.callbacks.onAudioEvent?.('success');
          } else {
            this.entities.updateEntity(enemy.id, { health: newHealth });
          }
        }
      });
    }

    // Player vs Collectible collisions
    collectibles.forEach(collectible => {
      const playerCollider = {
        x: player.x,
        y: player.y,
        width: this.config.playerSize.width,
        height: this.config.playerSize.height
      };

      const collectibleCollider = {
        x: collectible.x,
        y: collectible.y,
        width: this.config.collectibleSize.width,
        height: this.config.collectibleSize.height
      };

      if (this.collision.checkEntityCollision(playerCollider, collectibleCollider)) {
        this.entities.updateEntity(collectible.id, { collected: true });
        this.addScore(collectible.value);
        this.callbacks.onCollectibleCollected?.(collectible.id);
        this.callbacks.onAudioEvent?.('success');
      }
    });
  }

  private updateCamera(player: Player): void {
    // Simple camera follow
    this.camera.x = player.x;
    this.camera.y = Math.max(player.y, 5); // Keep camera above ground level
  }

  private addScore(points: number): void {
    this.score += points;
    this.callbacks.onScoreChange?.(this.score);
  }

  // Public API methods
  setGameState(state: GameState): void {
    this.gameState = state;
    this.callbacks.onGameStateChange?.(state);
  }

  getGameState(): GameState {
    return this.gameState;
  }

  getScore(): number {
    return this.score;
  }

  getCamera(): { x: number; y: number } {
    return { ...this.camera };
  }

  getEntities(): EntitySystem {
    return this.entities;
  }

  reset(): void {
    this.entities.clear();
    this.score = 0;
    this.camera = { x: 0, y: 0 };
    this.gameState = 'menu';
    this.input.reset();
  }
}