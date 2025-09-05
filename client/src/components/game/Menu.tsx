import { useGameState } from "../../lib/stores/useGameState";
import { GAME_CONSTANTS } from "../../lib/constants";

export default function Menu() {
  const { setGameState, initializeLevel } = useGameState();
  
  const startGame = () => {
    initializeLevel(1);
    setGameState("playing");
  };
  
  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      background: `linear-gradient(135deg, ${GAME_CONSTANTS.COLORS.SKY_BLUE} 0%, ${GAME_CONSTANTS.COLORS.PIKACHU_YELLOW} 100%)`,
      color: GAME_CONSTANTS.COLORS.DARK_GREY,
      fontFamily: 'Inter, sans-serif',
      zIndex: 1000
    }}>
      <div style={{
        background: GAME_CONSTANTS.COLORS.WHITE,
        border: `5px solid ${GAME_CONSTANTS.COLORS.DARK_GREY}`,
        borderRadius: '20px',
        padding: '40px',
        textAlign: 'center',
        boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
      }}>
        <h1 style={{
          fontSize: '48px',
          margin: '0 0 20px 0',
          color: GAME_CONSTANTS.COLORS.PIKACHU_YELLOW,
          textShadow: `2px 2px 0 ${GAME_CONSTANTS.COLORS.DARK_GREY}`
        }}>
          PIKACHU PLATFORMER
        </h1>
        
        <p style={{
          fontSize: '18px',
          margin: '20px 0',
          color: GAME_CONSTANTS.COLORS.DARK_GREY
        }}>
          Help Pikachu collect berries and defeat Pokemon enemies!
        </p>
        
        <button
          style={{
            background: GAME_CONSTANTS.COLORS.POKEMON_BLUE,
            color: GAME_CONSTANTS.COLORS.WHITE,
            border: 'none',
            borderRadius: '15px',
            padding: '15px 30px',
            fontSize: '24px',
            fontWeight: 'bold',
            cursor: 'pointer',
            boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
            transition: 'transform 0.1s'
          }}
          onClick={startGame}
          onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
          onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          START GAME
        </button>
        
        <div style={{
          marginTop: '30px',
          fontSize: '14px',
          color: GAME_CONSTANTS.COLORS.DARK_GREY,
          textAlign: 'left'
        }}>
          <p><strong>CONTROLS:</strong></p>
          <p>• A/D or Arrow Keys - Move left/right</p>
          <p>• SPACE/W/Up Arrow - Jump (double jump available!)</p>
          <p>• X - Attack enemies</p>
          <p>• R - Restart game</p>
        </div>
      </div>
    </div>
  );
}
