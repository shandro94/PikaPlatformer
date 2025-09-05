import { useGameState } from "../../lib/stores/useGameState";
import { GAME_CONSTANTS } from "../../lib/constants";

export default function GameOver() {
  const { score, resetGame } = useGameState();
  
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
      background: `linear-gradient(135deg, ${GAME_CONSTANTS.COLORS.POKEBALL_RED} 0%, ${GAME_CONSTANTS.COLORS.DARK_GREY} 100%)`,
      color: GAME_CONSTANTS.COLORS.WHITE,
      fontFamily: 'Inter, sans-serif',
      zIndex: 1000
    }}>
      <div style={{
        background: GAME_CONSTANTS.COLORS.WHITE,
        border: `5px solid ${GAME_CONSTANTS.COLORS.DARK_GREY}`,
        borderRadius: '20px',
        padding: '40px',
        textAlign: 'center',
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
        color: GAME_CONSTANTS.COLORS.DARK_GREY
      }}>
        <h1 style={{
          fontSize: '48px',
          margin: '0 0 20px 0',
          color: GAME_CONSTANTS.COLORS.POKEBALL_RED
        }}>
          GAME OVER
        </h1>
        
        <p style={{
          fontSize: '24px',
          margin: '20px 0',
          color: GAME_CONSTANTS.COLORS.PIKACHU_YELLOW,
          fontWeight: 'bold'
        }}>
          Final Score: {score}
        </p>
        
        <p style={{
          fontSize: '16px',
          margin: '20px 0'
        }}>
          Pikachu fainted! Better luck next time!
        </p>
        
        <button
          style={{
            background: GAME_CONSTANTS.COLORS.POKEMON_BLUE,
            color: GAME_CONSTANTS.COLORS.WHITE,
            border: 'none',
            borderRadius: '15px',
            padding: '15px 30px',
            fontSize: '20px',
            fontWeight: 'bold',
            cursor: 'pointer',
            boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
            transition: 'transform 0.1s',
            marginRight: '10px'
          }}
          onClick={resetGame}
          onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
          onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          PLAY AGAIN
        </button>
      </div>
    </div>
  );
}
