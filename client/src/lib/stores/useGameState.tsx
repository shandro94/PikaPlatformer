import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

export type GameState = "menu" | "playing" | "gameOver";

interface Player {
  x: number;
  y: number;
  velocityX: number;
  velocityY: number;
  health: number;
  isGrounded: boolean;
  airJumpsRemaining: number;
  facingRight: boolean;
  isAttacking: boolean;
}

interface Enemy {
  id: string;
  x: number;
  y: number;
  velocityX: number;
  health: number;
  type: string;
  patrolStart: number;
  patrolEnd: number;
  facingRight: boolean;
}

interface Collectible {
  id: string;
  x: number;
  y: number;
  type: string;
  collected: boolean;
}

interface Platform {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface GameStateStore {
  gameState: GameState;
  player: Player;
  enemies: Enemy[];
  collectibles: Collectible[];
  platforms: Platform[];
  score: number;
  level: number;
  camera: { x: number; y: number };
  
  // Actions
  setGameState: (state: GameState) => void;
  updatePlayer: (updates: Partial<Player>) => void;
  updateEnemy: (id: string, updates: Partial<Enemy>) => void;
  removeEnemy: (id: string) => void;
  collectItem: (id: string) => void;
  addScore: (points: number) => void;
  updateCamera: (x: number, y: number) => void;
  resetGame: () => void;
  initializeLevel: (levelNum: number) => void;
}

const initialPlayer: Player = {
  x: 2,
  y: 3,
  velocityX: 0,
  velocityY: 0,
  health: 100,
  isGrounded: false,
  airJumpsRemaining: 1,
  facingRight: true,
  isAttacking: false,
};

const createLevel1Data = () => ({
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
    { id: 'e1', x: 10, y: 2, velocityX: 0.5, health: 30, type: 'squirtle', patrolStart: 8, patrolEnd: 14, facingRight: true },
    { id: 'e2', x: 28, y: 2, velocityX: -0.7, health: 40, type: 'charmander', patrolStart: 25, patrolEnd: 35, facingRight: false },
    { id: 'e3', x: 52, y: 2, velocityX: 0.6, health: 50, type: 'bulbasaur', patrolStart: 48, patrolEnd: 58, facingRight: true },
  ],
  collectibles: [
    { id: 'c1', x: 10, y: 5.5, type: 'berry', collected: false },
    { id: 'c2', x: 17, y: 7.5, type: 'berry', collected: false },
    { id: 'c3', x: 32, y: 6.5, type: 'berry', collected: false },
    { id: 'c4', x: 40, y: 8.5, type: 'berry', collected: false },
    { id: 'c5', x: 53, y: 5.5, type: 'berry', collected: false },
    { id: 'c6', x: 60, y: 2, type: 'pokeball', collected: false },
  ]
});

export const useGameState = create<GameStateStore>()(
  subscribeWithSelector((set, get) => ({
    gameState: "menu",
    player: { ...initialPlayer },
    enemies: [],
    collectibles: [],
    platforms: [],
    score: 0,
    level: 1,
    camera: { x: 0, y: 0 },
    
    setGameState: (gameState) => set({ gameState }),
    
    updatePlayer: (updates) => set((state) => ({
      player: { ...state.player, ...updates }
    })),
    
    updateEnemy: (id, updates) => set((state) => ({
      enemies: state.enemies.map(enemy => 
        enemy.id === id ? { ...enemy, ...updates } : enemy
      )
    })),
    
    removeEnemy: (id) => set((state) => ({
      enemies: state.enemies.filter(enemy => enemy.id !== id)
    })),
    
    collectItem: (id) => set((state) => ({
      collectibles: state.collectibles.map(item =>
        item.id === id ? { ...item, collected: true } : item
      )
    })),
    
    addScore: (points) => set((state) => ({
      score: state.score + points
    })),
    
    updateCamera: (x, y) => set({ camera: { x, y } }),
    
    resetGame: () => set((state) => ({
      gameState: "menu",
      player: { ...initialPlayer },
      score: 0,
      level: 1,
      camera: { x: 0, y: 0 },
      ...createLevel1Data()
    })),
    
    initializeLevel: (levelNum) => {
      const levelData = createLevel1Data();
      set({
        level: levelNum,
        player: { ...initialPlayer },
        camera: { x: 0, y: 0 },
        ...levelData
      });
    }
  }))
);
