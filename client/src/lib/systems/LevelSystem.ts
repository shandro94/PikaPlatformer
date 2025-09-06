import { EntitySystem, Platform, Enemy, Collectible } from './EntitySystem';

export interface LevelConfig {
  id: string;
  name: string;
  platforms: Array<{
    x: number;
    y: number;
    width: number;
    height: number;
  }>;
  enemies: Array<{
    x: number;
    y: number;
    type: string;
    health?: number;
    patrolStart: number;
    patrolEnd: number;
    velocityX?: number;
  }>;
  collectibles: Array<{
    x: number;
    y: number;
    type: string;
    value?: number;
  }>;
  playerStart: {
    x: number;
    y: number;
  };
  backgroundConfig?: {
    skyColor?: string;
    ambientLight?: number;
  };
}

export class LevelSystem {
  private levels: Map<string, LevelConfig> = new Map();
  private currentLevelId: string | null = null;

  registerLevel(config: LevelConfig): void {
    this.levels.set(config.id, config);
  }

  getLevel(id: string): LevelConfig | undefined {
    return this.levels.get(id);
  }

  getCurrentLevelId(): string | null {
    return this.currentLevelId;
  }

  loadLevel(levelId: string, entitySystem: EntitySystem): boolean {
    const levelConfig = this.levels.get(levelId);
    if (!levelConfig) {
      console.error(`Level ${levelId} not found`);
      return false;
    }

    // Clear existing entities
    entitySystem.clear();

    // Create player
    entitySystem.createPlayer({
      id: 'player',
      x: levelConfig.playerStart.x,
      y: levelConfig.playerStart.y
    });

    // Create platforms
    levelConfig.platforms.forEach((platformData, index) => {
      entitySystem.createPlatform({
        id: `platform_${index}`,
        ...platformData
      });
    });

    // Create enemies
    levelConfig.enemies.forEach((enemyData, index) => {
      entitySystem.createEnemy({
        id: `enemy_${index}`,
        enemyType: enemyData.type,
        x: enemyData.x,
        y: enemyData.y,
        health: enemyData.health || 50,
        maxHealth: enemyData.health || 50,
        patrolStart: enemyData.patrolStart,
        patrolEnd: enemyData.patrolEnd,
        velocityX: enemyData.velocityX || 0.5,
        facingRight: (enemyData.velocityX || 0.5) > 0
      });
    });

    // Create collectibles
    levelConfig.collectibles.forEach((collectibleData, index) => {
      const defaultValue = collectibleData.type === 'pokeball' ? 50 : 10;
      entitySystem.createCollectible({
        id: `collectible_${index}`,
        collectibleType: collectibleData.type,
        x: collectibleData.x,
        y: collectibleData.y,
        value: collectibleData.value || defaultValue
      });
    });

    this.currentLevelId = levelId;
    return true;
  }

  getAllLevels(): LevelConfig[] {
    return Array.from(this.levels.values());
  }

  hasLevel(id: string): boolean {
    return this.levels.has(id);
  }

  // Create default levels
  createDefaultLevels(): void {
    const level1: LevelConfig = {
      id: 'level1',
      name: 'Pallet Town Plains',
      playerStart: { x: 2, y: 3 },
      platforms: [
        // Ground platforms
        { x: 0, y: 0, width: 20, height: 1 },
        { x: 25, y: 0, width: 15, height: 1 },
        { x: 45, y: 0, width: 20, height: 1 },
        // Floating platforms
        { x: 8, y: 4, width: 4, height: 0.5 },
        { x: 15, y: 6, width: 3, height: 0.5 },
        { x: 22, y: 3, width: 5, height: 0.5 },
        { x: 30, y: 5, width: 4, height: 0.5 },
        { x: 38, y: 7, width: 3, height: 0.5 },
        { x: 50, y: 4, width: 6, height: 0.5 },
      ],
      enemies: [
        { x: 10, y: 2, type: 'squirtle', health: 30, patrolStart: 8, patrolEnd: 14, velocityX: 0.5 },
        { x: 28, y: 2, type: 'charmander', health: 40, patrolStart: 25, patrolEnd: 35, velocityX: -0.7 },
        { x: 52, y: 2, type: 'bulbasaur', health: 50, patrolStart: 48, patrolEnd: 58, velocityX: 0.6 },
      ],
      collectibles: [
        { x: 10, y: 5.5, type: 'berry' },
        { x: 17, y: 7.5, type: 'berry' },
        { x: 32, y: 6.5, type: 'berry' },
        { x: 40, y: 8.5, type: 'berry' },
        { x: 53, y: 5.5, type: 'berry' },
        { x: 60, y: 2, type: 'pokeball' },
      ],
      backgroundConfig: {
        skyColor: '#87CEEB',
        ambientLight: 1.0
      }
    };

    this.registerLevel(level1);

    // Example of how easy it is to add a new level
    const level2: LevelConfig = {
      id: 'level2',
      name: 'Viridian Forest',
      playerStart: { x: 2, y: 3 },
      platforms: [
        { x: 0, y: 0, width: 30, height: 1 },
        { x: 35, y: 0, width: 25, height: 1 },
        // More challenging floating platforms
        { x: 5, y: 3, width: 2, height: 0.5 },
        { x: 10, y: 5, width: 2, height: 0.5 },
        { x: 15, y: 7, width: 2, height: 0.5 },
        { x: 20, y: 4, width: 3, height: 0.5 },
        { x: 30, y: 6, width: 2, height: 0.5 },
        { x: 40, y: 8, width: 4, height: 0.5 },
      ],
      enemies: [
        { x: 8, y: 2, type: 'squirtle', health: 40, patrolStart: 5, patrolEnd: 12, velocityX: 0.8 },
        { x: 18, y: 2, type: 'bulbasaur', health: 45, patrolStart: 15, patrolEnd: 25, velocityX: -0.6 },
        { x: 35, y: 2, type: 'charmander', health: 50, patrolStart: 32, patrolEnd: 42, velocityX: 0.9 },
        { x: 50, y: 2, type: 'squirtle', health: 35, patrolStart: 45, patrolEnd: 55, velocityX: -0.7 },
      ],
      collectibles: [
        { x: 7, y: 4.5, type: 'berry' },
        { x: 12, y: 6.5, type: 'berry' },
        { x: 17, y: 8.5, type: 'berry' },
        { x: 22, y: 5.5, type: 'pokeball' },
        { x: 32, y: 7.5, type: 'berry' },
        { x: 42, y: 9.5, type: 'berry' },
        { x: 55, y: 3, type: 'pokeball' },
      ],
      backgroundConfig: {
        skyColor: '#228B22',
        ambientLight: 0.8
      }
    };

    this.registerLevel(level2);
  }
}