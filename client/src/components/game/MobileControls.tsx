import React, { useEffect, useRef } from 'react';
import { GAME_CONSTANTS } from '../../lib/constants';

interface MobileControlsProps {
  onMoveLeft: (pressed: boolean) => void;
  onMoveRight: (pressed: boolean) => void;
  onJump: (pressed: boolean) => void;
  onAttack: (pressed: boolean) => void;
}

export default function MobileControls({ onMoveLeft, onMoveRight, onJump, onAttack }: MobileControlsProps) {
  const leftButtonRef = useRef<HTMLButtonElement>(null);
  const rightButtonRef = useRef<HTMLButtonElement>(null);
  const jumpButtonRef = useRef<HTMLButtonElement>(null);
  const attackButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleTouchStart = (button: HTMLButtonElement, callback: (pressed: boolean) => void) => {
      const onTouchStart = (e: TouchEvent) => {
        e.preventDefault();
        button.style.transform = 'scale(0.9)';
        button.style.opacity = '0.8';
        callback(true);
      };
      
      const onTouchEnd = (e: TouchEvent) => {
        e.preventDefault();
        button.style.transform = 'scale(1)';
        button.style.opacity = '1';
        callback(false);
      };

      button.addEventListener('touchstart', onTouchStart, { passive: false });
      button.addEventListener('touchend', onTouchEnd, { passive: false });
      button.addEventListener('touchcancel', onTouchEnd, { passive: false });

      return () => {
        button.removeEventListener('touchstart', onTouchStart);
        button.removeEventListener('touchend', onTouchEnd);
        button.removeEventListener('touchcancel', onTouchEnd);
      };
    };

    const cleanupFunctions: (() => void)[] = [];

    if (leftButtonRef.current) {
      cleanupFunctions.push(handleTouchStart(leftButtonRef.current, onMoveLeft));
    }
    if (rightButtonRef.current) {
      cleanupFunctions.push(handleTouchStart(rightButtonRef.current, onMoveRight));
    }
    if (jumpButtonRef.current) {
      cleanupFunctions.push(handleTouchStart(jumpButtonRef.current, onJump));
    }
    if (attackButtonRef.current) {
      cleanupFunctions.push(handleTouchStart(attackButtonRef.current, onAttack));
    }

    return () => {
      cleanupFunctions.forEach(cleanup => cleanup());
    };
  }, [onMoveLeft, onMoveRight, onJump, onAttack]);

  const buttonStyle: React.CSSProperties = {
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    border: `2px solid ${GAME_CONSTANTS.COLORS.DARK_GREY}`,
    backgroundColor: GAME_CONSTANTS.COLORS.WHITE,
    color: GAME_CONSTANTS.COLORS.DARK_GREY,
    fontSize: '20px',
    fontWeight: 'bold',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    touchAction: 'manipulation',
    userSelect: 'none',
    boxShadow: '0 3px 6px rgba(0,0,0,0.3)',
    transition: 'transform 0.1s, opacity 0.1s',
    cursor: 'pointer'
  };

  const dPadStyle: React.CSSProperties = {
    position: 'absolute',
    bottom: '20px',
    left: '20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px'
  };

  const actionButtonsStyle: React.CSSProperties = {
    position: 'absolute',
    bottom: '20px',
    right: '20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px'
  };

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none', zIndex: 50 }}>
      {/* D-Pad Controls */}
      <div style={dPadStyle}>
        {/* Movement buttons row */}
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <button
            ref={leftButtonRef}
            style={{ ...buttonStyle, pointerEvents: 'auto' }}
            onMouseDown={(e) => {
              e.currentTarget.style.transform = 'scale(0.9)';
              onMoveLeft(true);
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              onMoveLeft(false);
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              onMoveLeft(false);
            }}
          >
            ←
          </button>
          <button
            ref={rightButtonRef}
            style={{ ...buttonStyle, pointerEvents: 'auto' }}
            onMouseDown={(e) => {
              e.currentTarget.style.transform = 'scale(0.9)';
              onMoveRight(true);
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              onMoveRight(false);
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              onMoveRight(false);
            }}
          >
            →
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div style={actionButtonsStyle}>
        <button
          ref={jumpButtonRef}
          style={{ 
            ...buttonStyle, 
            pointerEvents: 'auto',
            backgroundColor: GAME_CONSTANTS.COLORS.PIKACHU_YELLOW,
            color: GAME_CONSTANTS.COLORS.DARK_GREY,
            width: '70px',
            height: '70px'
          }}
          onMouseDown={(e) => {
            e.currentTarget.style.transform = 'scale(0.9)';
            onJump(true);
          }}
          onMouseUp={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            onJump(false);
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            onJump(false);
          }}
        >
          ↑
        </button>
        <button
          ref={attackButtonRef}
          style={{ 
            ...buttonStyle, 
            pointerEvents: 'auto',
            backgroundColor: GAME_CONSTANTS.COLORS.POKEBALL_RED,
            color: GAME_CONSTANTS.COLORS.WHITE
          }}
          onMouseDown={(e) => {
            e.currentTarget.style.transform = 'scale(0.9)';
            onAttack(true);
          }}
          onMouseUp={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            onAttack(false);
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            onAttack(false);
          }}
        >
          ⚡
        </button>
      </div>
    </div>
  );
}