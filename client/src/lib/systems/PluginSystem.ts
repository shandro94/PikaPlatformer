import { GameSystem } from './GameSystem';
import { EntitySystem } from './EntitySystem';
import { ComponentSystem } from './ComponentSystem';

export interface GamePlugin {
  name: string;
  version: string;
  enabled: boolean;
  
  // Plugin lifecycle methods
  onInstall?(gameSystem: GameSystem): void;
  onEnable?(gameSystem: GameSystem): void;
  onDisable?(gameSystem: GameSystem): void;
  onUninstall?(gameSystem: GameSystem): void;
  
  // Game loop hooks
  onUpdate?(delta: number, gameSystem: GameSystem): void;
  onPreRender?(gameSystem: GameSystem): void;
  onPostRender?(gameSystem: GameSystem): void;
  
  // Event hooks
  onPlayerMove?(player: any, gameSystem: GameSystem): void;
  onPlayerJump?(player: any, gameSystem: GameSystem): void;
  onPlayerAttack?(player: any, gameSystem: GameSystem): void;
  onEnemyDefeated?(enemy: any, gameSystem: GameSystem): void;
  onCollectibleCollected?(collectible: any, gameSystem: GameSystem): void;
  onLevelComplete?(levelId: string, gameSystem: GameSystem): void;
  onGameStateChange?(oldState: string, newState: string, gameSystem: GameSystem): void;
}

export class PluginSystem {
  private plugins: Map<string, GamePlugin> = new Map();
  private loadOrder: string[] = [];

  registerPlugin(plugin: GamePlugin): void {
    if (this.plugins.has(plugin.name)) {
      console.warn(`Plugin ${plugin.name} is already registered`);
      return;
    }

    this.plugins.set(plugin.name, plugin);
    this.loadOrder.push(plugin.name);
    console.log(`Plugin ${plugin.name} v${plugin.version} registered`);
  }

  enablePlugin(pluginName: string, gameSystem: GameSystem): boolean {
    const plugin = this.plugins.get(pluginName);
    if (!plugin) {
      console.error(`Plugin ${pluginName} not found`);
      return false;
    }

    if (plugin.enabled) {
      console.warn(`Plugin ${pluginName} is already enabled`);
      return true;
    }

    try {
      plugin.onEnable?.(gameSystem);
      plugin.enabled = true;
      console.log(`Plugin ${pluginName} enabled`);
      return true;
    } catch (error) {
      console.error(`Failed to enable plugin ${pluginName}:`, error);
      return false;
    }
  }

  disablePlugin(pluginName: string, gameSystem: GameSystem): boolean {
    const plugin = this.plugins.get(pluginName);
    if (!plugin) {
      console.error(`Plugin ${pluginName} not found`);
      return false;
    }

    if (!plugin.enabled) {
      console.warn(`Plugin ${pluginName} is already disabled`);
      return true;
    }

    try {
      plugin.onDisable?.(gameSystem);
      plugin.enabled = false;
      console.log(`Plugin ${pluginName} disabled`);
      return true;
    } catch (error) {
      console.error(`Failed to disable plugin ${pluginName}:`, error);
      return false;
    }
  }

  // Call plugin hooks
  callHook(hookName: keyof GamePlugin, ...args: any[]): void {
    for (const pluginName of this.loadOrder) {
      const plugin = this.plugins.get(pluginName);
      if (plugin && plugin.enabled) {
        try {
          const hook = plugin[hookName] as Function;
          if (typeof hook === 'function') {
            hook.apply(plugin, args);
          }
        } catch (error) {
          console.error(`Error in plugin ${pluginName} hook ${hookName}:`, error);
        }
      }
    }
  }

  getPlugin(name: string): GamePlugin | undefined {
    return this.plugins.get(name);
  }

  getAllPlugins(): GamePlugin[] {
    return Array.from(this.plugins.values());
  }

  getEnabledPlugins(): GamePlugin[] {
    return Array.from(this.plugins.values()).filter(p => p.enabled);
  }
}

// Example plugins for demonstration
export const PowerUpPlugin: GamePlugin = {
  name: 'PowerUpPlugin',
  version: '1.0.0',
  enabled: false,

  onEnable(gameSystem: GameSystem) {
    console.log('PowerUp plugin: Adding power-up mechanics');
    // Could add new collectible types, temporary abilities, etc.
  },

  onCollectibleCollected(collectible: any, gameSystem: GameSystem) {
    if (collectible.collectibleType === 'powerup') {
      console.log('Power-up collected! Applying effect...');
      // Apply temporary effects to player
    }
  }
};

export const WeatherPlugin: GamePlugin = {
  name: 'WeatherPlugin',
  version: '1.0.0',
  enabled: false,

  onUpdate(delta: number, gameSystem: GameSystem) {
    // Could add weather effects like rain, wind affecting movement
    // Particle systems, visual effects, etc.
  },

  onLevelComplete(levelId: string, gameSystem: GameSystem) {
    console.log(`Weather plugin: Level ${levelId} completed, changing weather`);
  }
};

export const AchievementPlugin: GamePlugin = {
  name: 'AchievementPlugin',
  version: '1.0.0',
  enabled: false,

  onEnemyDefeated(enemy: any, gameSystem: GameSystem) {
    console.log('Achievement plugin: Enemy defeated, checking for achievements');
    // Track enemy defeats, award achievements
  },

  onPlayerJump(player: any, gameSystem: GameSystem) {
    // Track jumps for jump-related achievements
  }
};