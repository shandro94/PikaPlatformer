import { create } from "zustand";

interface MobileInputState {
  leftPressed: boolean;
  rightPressed: boolean;
  jumpPressed: boolean;
  attackPressed: boolean;
  
  // Actions
  setLeftPressed: (pressed: boolean) => void;
  setRightPressed: (pressed: boolean) => void;
  setJumpPressed: (pressed: boolean) => void;
  setAttackPressed: (pressed: boolean) => void;
}

export const useMobileInput = create<MobileInputState>((set) => ({
  leftPressed: false,
  rightPressed: false,
  jumpPressed: false,
  attackPressed: false,
  
  setLeftPressed: (pressed: boolean) => set({ leftPressed: pressed }),
  setRightPressed: (pressed: boolean) => set({ rightPressed: pressed }),
  setJumpPressed: (pressed: boolean) => set({ jumpPressed: pressed }),
  setAttackPressed: (pressed: boolean) => set({ attackPressed: pressed }),
}));