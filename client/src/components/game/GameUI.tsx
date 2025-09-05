import { useGameState } from "../../lib/stores/useGameState";
import { useAudio } from "../../lib/stores/useAudio";
import { useIsMobile } from "../../hooks/use-is-mobile";
import { GAME_CONSTANTS } from "../../lib/constants";

export default function GameUI() {
  const { player, score, level } = useGameState();
  const { toggleMute, isMuted } = useAudio();
  const isMobile = useIsMobile();
  
  const healthPercent = (player.health / 100) * 100;
  
  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      padding: '20px',
      pointerEvents: 'none',
      zIndex: 100
    }}>
      {/* Top HUD */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        color: GAME_CONSTANTS.COLORS.DARK_GREY,
        fontFamily: 'Inter, sans-serif',
        fontWeight: 'bold'
      }}>
        {/* Health Bar */}
        <div style={{
          background: GAME_CONSTANTS.COLORS.WHITE,
          border: `3px solid ${GAME_CONSTANTS.COLORS.DARK_GREY}`,
          borderRadius: '10px',
          padding: '10px',
          minWidth: '200px'
        }}>
          <div style={{ fontSize: '14px', marginBottom: '5px' }}>PIKACHU HP</div>
          <div style={{
            width: '100%',
            height: '20px',
            background: '#ddd',
            borderRadius: '10px',
            overflow: 'hidden'
          }}>
            <div style={{
              width: `${healthPercent}%`,
              height: '100%',
              background: healthPercent > 50 ? '#4CAF50' : healthPercent > 25 ? '#FF9800' : '#F44336',
              transition: 'width 0.3s ease'
            }} />
          </div>
          <div style={{ fontSize: '12px', marginTop: '2px' }}>
            {player.health}/100
          </div>
        </div>
        
        {/* Score and Level */}
        <div style={{
          background: GAME_CONSTANTS.COLORS.WHITE,
          border: `3px solid ${GAME_CONSTANTS.COLORS.DARK_GREY}`,
          borderRadius: '10px',
          padding: '10px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '18px' }}>SCORE: {score}</div>
          <div style={{ fontSize: '14px' }}>LEVEL: {level}</div>
        </div>
        
        {/* Sound Toggle */}
        <button
          style={{
            background: GAME_CONSTANTS.COLORS.POKEMON_BLUE,
            color: GAME_CONSTANTS.COLORS.WHITE,
            border: 'none',
            borderRadius: '10px',
            padding: '10px 15px',
            fontSize: '14px',
            fontWeight: 'bold',
            cursor: 'pointer',
            pointerEvents: 'auto'
          }}
          onClick={toggleMute}
        >
          {isMuted ? '🔇' : '🔊'}
        </button>
      </div>
      
      {/* Controls - Only show on larger screens */}
      <div style={{
        position: 'absolute',
        bottom: '20px',
        left: '20px',
        background: 'rgba(255, 255, 255, 0.9)',
        border: `2px solid ${GAME_CONSTANTS.COLORS.DARK_GREY}`,
        borderRadius: '10px',
        padding: '15px',
        fontSize: '12px',
        fontFamily: 'Inter, sans-serif',
        color: GAME_CONSTANTS.COLORS.DARK_GREY,
        display: isMobile ? 'none' : 'block'
      }}>
        <div><strong>CONTROLS:</strong></div>
        <div>A/D or ←/→ - Move</div>
        <div>SPACE/W/↑ - Jump</div>
        <div>X - Attack</div>
        <div>R - Restart</div>
      </div>
      
      {/* Mobile Instructions */}
      {isMobile && (
        <div style={{
          position: 'absolute',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(255, 255, 255, 0.9)',
          border: `2px solid ${GAME_CONSTANTS.COLORS.DARK_GREY}`,
          borderRadius: '10px',
          padding: '10px 20px',
          fontSize: '12px',
          fontFamily: 'Inter, sans-serif',
          color: GAME_CONSTANTS.COLORS.DARK_GREY,
          textAlign: 'center'
        }}>
          <div><strong>Use touch buttons to play!</strong></div>
        </div>
      )}
    </div>
  );
}
