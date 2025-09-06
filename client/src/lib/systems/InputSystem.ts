export interface InputState {
  left: boolean;
  right: boolean;
  jump: boolean;
  attack: boolean;
  restart: boolean;
}

export interface InputEvents {
  onJumpPressed?: () => void;
  onAttackPressed?: () => void;
  onRestartPressed?: () => void;
}

export class InputSystem {
  private previousState: InputState = {
    left: false,
    right: false,
    jump: false,
    attack: false,
    restart: false
  };

  processInput(
    currentState: InputState, 
    events?: InputEvents
  ): { 
    movement: 'left' | 'right' | 'none';
    jumpPressed: boolean;
    attackPressed: boolean;
    restartPressed: boolean;
  } {
    // Determine movement direction
    let movement: 'left' | 'right' | 'none' = 'none';
    if (currentState.left && !currentState.right) {
      movement = 'left';
    } else if (currentState.right && !currentState.left) {
      movement = 'right';
    }

    // Detect button presses (not holds)
    const jumpPressed = currentState.jump && !this.previousState.jump;
    const attackPressed = currentState.attack && !this.previousState.attack;
    const restartPressed = currentState.restart && !this.previousState.restart;

    // Trigger events
    if (jumpPressed && events?.onJumpPressed) {
      events.onJumpPressed();
    }
    if (attackPressed && events?.onAttackPressed) {
      events.onAttackPressed();
    }
    if (restartPressed && events?.onRestartPressed) {
      events.onRestartPressed();
    }

    // Update previous state
    this.previousState = { ...currentState };

    return {
      movement,
      jumpPressed,
      attackPressed,
      restartPressed
    };
  }

  reset(): void {
    this.previousState = {
      left: false,
      right: false,
      jump: false,
      attack: false,
      restart: false
    };
  }
}