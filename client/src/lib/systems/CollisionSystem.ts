import { checkAABBCollision } from '../gameUtils';

export interface ColliderComponent {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface CollisionResult {
  hasCollision: boolean;
  correctedY?: number;
  isGrounded?: boolean;
}

export class CollisionSystem {
  checkPlatformCollisions(
    entity: ColliderComponent,
    platforms: ColliderComponent[],
    entityVelocityY: number,
    entityCurrentY: number
  ): CollisionResult {
    const entityBounds = {
      x: entity.x - entity.width / 2,
      y: entity.y - entity.height / 2,
      width: entity.width,
      height: entity.height
    };

    for (const platform of platforms) {
      const platformBounds = {
        x: platform.x - platform.width / 2,
        y: platform.y - platform.height / 2,
        width: platform.width,
        height: platform.height
      };

      if (checkAABBCollision(entityBounds, platformBounds)) {
        // Landing on top of platform
        if (entityVelocityY <= 0 && entityCurrentY > platform.y + platform.height / 2) {
          const correctedY = platform.y + platform.height / 2 + entity.height / 2;
          return {
            hasCollision: true,
            correctedY,
            isGrounded: true
          };
        }
      }
    }

    return { hasCollision: false };
  }

  checkEntityCollision(entityA: ColliderComponent, entityB: ColliderComponent): boolean {
    const boundsA = {
      x: entityA.x - entityA.width / 2,
      y: entityA.y - entityA.height / 2,
      width: entityA.width,
      height: entityA.height
    };

    const boundsB = {
      x: entityB.x - entityB.width / 2,
      y: entityB.y - entityB.height / 2,
      width: entityB.width,
      height: entityB.height
    };

    return checkAABBCollision(boundsA, boundsB);
  }

  isInRange(x1: number, y1: number, x2: number, y2: number, range: number): boolean {
    const distance = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
    return distance <= range;
  }
}