import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect } from "react";
import { KeyboardControls } from "@react-three/drei";
import { useAudio } from "./lib/stores/useAudio";
import { useGameState } from "./lib/stores/useGameState";
import { useMobileInput } from "./lib/stores/useMobileInput";
import { useIsMobile } from "./hooks/use-is-mobile";
import GameCanvas from "./components/game/GameCanvas";
import GameUI from "./components/game/GameUI";
import Menu from "./components/game/Menu";
import GameOver from "./components/game/GameOver";
import MobileControls from "./components/game/MobileControls";
import "@fontsource/inter";

// Define control keys for the game
enum Controls {
  left = 'left',
  right = 'right',
  jump = 'jump',
  attack = 'attack',
  restart = 'restart'
}

const controls = [
  { name: Controls.left, keys: ["KeyA", "ArrowLeft"] },
  { name: Controls.right, keys: ["KeyD", "ArrowRight"] },
  { name: Controls.jump, keys: ["Space", "KeyW", "ArrowUp"] },
  { name: Controls.attack, keys: ["KeyX"] },
  { name: Controls.restart, keys: ["KeyR"] },
];

function App() {
  const { gameState } = useGameState();
  const { setBackgroundMusic, setHitSound, setSuccessSound } = useAudio();
  const { setLeftPressed, setRightPressed, setJumpPressed, setAttackPressed } = useMobileInput();
  const isMobile = useIsMobile();

  // Initialize audio
  useEffect(() => {
    const bgMusic = new Audio("/sounds/background.mp3");
    bgMusic.loop = true;
    bgMusic.volume = 0.3;
    setBackgroundMusic(bgMusic);

    const hitAudio = new Audio("/sounds/hit.mp3");
    hitAudio.volume = 0.5;
    setHitSound(hitAudio);

    const successAudio = new Audio("/sounds/success.mp3");
    successAudio.volume = 0.7;
    setSuccessSound(successAudio);
  }, [setBackgroundMusic, setHitSound, setSuccessSound]);

  return (
    <div style={{ 
      width: '100vw', 
      height: '100vh', 
      position: 'relative', 
      overflow: 'hidden',
      background: 'linear-gradient(to bottom, #87CEEB 0%, #98FB98 100%)'
    }}>
      <KeyboardControls map={controls}>
        {gameState === 'menu' && <Menu />}
        
        {gameState === 'playing' && (
          <>
            <Canvas
              camera={{
                position: [0, 0, isMobile ? 22 : 18],
                fov: 45,
                near: 0.1,
                far: 1000
              }}
              gl={{
                antialias: true,
                powerPreference: "default"
              }}
              style={{ position: 'absolute', top: 0, left: 0 }}
            >
              <color attach="background" args={["#87CEEB"]} />
              
              {/* Lighting for 2D sprites */}
              <ambientLight intensity={0.8} />
              <directionalLight position={[10, 10, 5]} intensity={0.5} />

              <Suspense fallback={null}>
                <GameCanvas />
              </Suspense>
            </Canvas>
            <GameUI />
            <MobileControls
              onMoveLeft={setLeftPressed}
              onMoveRight={setRightPressed}
              onJump={setJumpPressed}
              onAttack={setAttackPressed}
            />
          </>
        )}

        {gameState === 'gameOver' && <GameOver />}
      </KeyboardControls>
    </div>
  );
}

export default App;
