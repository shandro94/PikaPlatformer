// Component system for extensible game mechanics
export interface Component {
  type: string;
  enabled: boolean;
}

export interface HealthComponent extends Component {
  type: 'health';
  current: number;
  maximum: number;
  invulnerable?: boolean;
  invulnerabilityTime?: number;
}

export interface MovementComponent extends Component {
  type: 'movement';
  speed: number;
  acceleration?: number;
  maxSpeed?: number;
  jumpForce?: number;
  airJumps?: number;
}

export interface AIComponent extends Component {
  type: 'ai';
  behavior: string;
  parameters: { [key: string]: any };
}

export interface AnimationComponent extends Component {
  type: 'animation';
  currentAnimation: string;
  animations: { [key: string]: any };
  animationSpeed?: number;
}

export interface AudioComponent extends Component {
  type: 'audio';
  sounds: { [key: string]: string };
  volume?: number;
}

export interface RenderComponent extends Component {
  type: 'render';
  model?: string;
  color?: string;
  scale?: { x: number; y: number; z: number };
  rotation?: { x: number; y: number; z: number };
}

export type GameComponent = 
  | HealthComponent
  | MovementComponent
  | AIComponent
  | AnimationComponent
  | AudioComponent
  | RenderComponent;

export class ComponentSystem {
  private entityComponents: Map<string, Map<string, GameComponent>> = new Map();

  addComponent(entityId: string, component: GameComponent): void {
    if (!this.entityComponents.has(entityId)) {
      this.entityComponents.set(entityId, new Map());
    }
    
    const components = this.entityComponents.get(entityId)!;
    components.set(component.type, component);
  }

  removeComponent(entityId: string, componentType: string): void {
    const components = this.entityComponents.get(entityId);
    if (components) {
      components.delete(componentType);
    }
  }

  getComponent<T extends GameComponent>(entityId: string, componentType: string): T | undefined {
    const components = this.entityComponents.get(entityId);
    return components?.get(componentType) as T;
  }

  getComponents(entityId: string): GameComponent[] {
    const components = this.entityComponents.get(entityId);
    return components ? Array.from(components.values()) : [];
  }

  getEntitiesWithComponent(componentType: string): string[] {
    const entities: string[] = [];
    for (const [entityId, components] of this.entityComponents.entries()) {
      if (components.has(componentType)) {
        entities.push(entityId);
      }
    }
    return entities;
  }

  hasComponent(entityId: string, componentType: string): boolean {
    const components = this.entityComponents.get(entityId);
    return components?.has(componentType) || false;
  }

  updateComponent(entityId: string, componentType: string, updates: Partial<GameComponent>): void {
    const component = this.getComponent(entityId, componentType);
    if (component) {
      Object.assign(component, updates);
    }
  }

  removeEntity(entityId: string): void {
    this.entityComponents.delete(entityId);
  }

  clear(): void {
    this.entityComponents.clear();
  }
}