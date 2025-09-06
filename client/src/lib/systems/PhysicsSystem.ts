export interface PhysicsComponent {
  x: number;
  y: number;
  velocityX: number;
  velocityY: number;
  isGrounded?: boolean;
  airJumpsRemaining?: number;
}

export interface PhysicsConfig {
  gravity: number;
  friction: number;
  jumpForce: number;
  doubleJumpForce: number;
  moveSpeed: number;
}

export class PhysicsSystem {
  private config: PhysicsConfig;

  constructor(config: PhysicsConfig) {
    this.config = config;
  }

  updatePhysics(entity: PhysicsComponent, delta: number): PhysicsComponent {
    // Apply gravity
    const newVelocityY = entity.velocityY + this.config.gravity * delta * 60;
    
    // Apply friction
    const newVelocityX = entity.velocityX * this.config.friction;
    
    // Update position
    const newX = entity.x + newVelocityX * delta;
    const newY = entity.y + newVelocityY * delta;
    
    return {
      ...entity,
      x: newX,
      y: newY,
      velocityX: newVelocityX,
      velocityY: newVelocityY,
    };
  }

  applyMovement(entity: PhysicsComponent, direction: 'left' | 'right' | 'none'): PhysicsComponent {
    let newVelocityX = entity.velocityX;
    
    switch (direction) {
      case 'left':
        newVelocityX = -this.config.moveSpeed;
        break;
      case 'right':
        newVelocityX = this.config.moveSpeed;
        break;
      case 'none':
        // Keep current velocity (friction will be applied in updatePhysics)
        break;
    }
    
    return {
      ...entity,
      velocityX: newVelocityX,
    };
  }

  applyJump(entity: PhysicsComponent, jumpType: 'ground' | 'air'): PhysicsComponent {
    if (jumpType === 'ground' && entity.isGrounded) {
      return {
        ...entity,
        velocityY: this.config.jumpForce,
      };
    }
    
    if (jumpType === 'air' && !entity.isGrounded && (entity.airJumpsRemaining || 0) > 0) {
      return {
        ...entity,
        velocityY: this.config.doubleJumpForce,
        airJumpsRemaining: (entity.airJumpsRemaining || 0) - 1,
      };
    }
    
    return entity;
  }
}