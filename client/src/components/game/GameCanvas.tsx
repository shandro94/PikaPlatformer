import { useFrame } from "@react-three/fiber";
import { useKeyboardControls } from "@react-three/drei";
import { useEffect, useRef } from "react";
import { useGameState } from "../../lib/stores/useGameState";
import { useAudio } from "../../lib/stores/useAudio";
import { useMobileInput } from "../../lib/stores/useMobileInput";
import { GAME_CONSTANTS } from "../../lib/constants";
import { checkAABBCollision } from "../../lib/gameUtils";
import Player from "./Player";
import Enemy from "./Enemy";
import Platform from "./Platform";
import Collectible from "./Collectible";
import * as THREE from "three";

enum Controls {
  left = 'left',
  right = 'right',
  jump = 'jump',
  attack = 'attack',
  restart = 'restart'
}

export default function GameCanvas() {
  const [subscribe, getKeys] = useKeyboardControls<Controls>();
  const mobileInput = useMobileInput();
  const {
    player,
    enemies,
    collectibles,
    platforms,
    updatePlayer,
    updateEnemy,
    removeEnemy,
    collectItem,
    addScore,
    updateCamera,
    setGameState
  } = useGameState();
  
  const { playHit, playSuccess, backgroundMusic, isMuted } = useAudio();
  const cameraRef = useRef<THREE.OrthographicCamera>();
  const lastJumpState = useRef(false);
  
  // Start background music
  useEffect(() => {
    if (backgroundMusic && !isMuted) {
      backgroundMusic.play().catch(console.log);
    }
    return () => {
      if (backgroundMusic) {
        backgroundMusic.pause();
      }
    };
  }, [backgroundMusic, isMuted]);

  useFrame((state, delta) => {
    const keys = getKeys();
    
    // Combine keyboard and mobile inputs
    const leftPressed = keys.left || mobileInput.leftPressed;
    const rightPressed = keys.right || mobileInput.rightPressed;
    const jumpPressed = keys.jump || mobileInput.jumpPressed;
    const attackPressed = keys.attack || mobileInput.attackPressed;
    
    // Player movement
    let newVelX = player.velocityX * 0.8; // Friction
    let newVelY = player.velocityY + GAME_CONSTANTS.GRAVITY * delta * 60;
    
    // Horizontal movement
    if (leftPressed && !rightPressed) {
      newVelX = -GAME_CONSTANTS.MOVE_SPEED;
      updatePlayer({ facingRight: false });
    } else if (rightPressed && !leftPressed) {
      newVelX = GAME_CONSTANTS.MOVE_SPEED;
      updatePlayer({ facingRight: true });
    }
    
    // Jumping - only trigger on fresh key press, not held
    const jumpJustPressed = jumpPressed && !lastJumpState.current;
    lastJumpState.current = jumpPressed;
    
    let airJumpsToConsume = 0;
    if (jumpJustPressed) {
      if (player.isGrounded) {
        // Can always jump when on ground
        newVelY = GAME_CONSTANTS.JUMP_FORCE;
        console.log('Ground jump');
      } else if (player.airJumpsRemaining > 0) {
        // Can jump in air only if air jumps remain
        newVelY = GAME_CONSTANTS.DOUBLE_JUMP_FORCE;
        airJumpsToConsume = 1;
        console.log('Air jump used, remaining:', player.airJumpsRemaining - 1);
      }
    }
    
    // Update player position
    const newX = player.x + newVelX * delta;
    const newY = player.y + newVelY * delta;
    
    // Platform collision detection
    let isGrounded = false;
    const playerBounds = {
      x: newX - GAME_CONSTANTS.PLAYER_SIZE.width / 2,
      y: newY - GAME_CONSTANTS.PLAYER_SIZE.height / 2,
      width: GAME_CONSTANTS.PLAYER_SIZE.width,
      height: GAME_CONSTANTS.PLAYER_SIZE.height
    };
    
    platforms.forEach(platform => {
      const platformBounds = {
        x: platform.x - platform.width / 2,
        y: platform.y - platform.height / 2,
        width: platform.width,
        height: platform.height
      };
      
      if (checkAABBCollision(playerBounds, platformBounds)) {
        // Landing on top of platform
        if (player.velocityY <= 0 && player.y > platform.y + platform.height / 2) {
          newVelY = 0;
          updatePlayer({ y: platform.y + platform.height / 2 + GAME_CONSTANTS.PLAYER_SIZE.height / 2 });
          isGrounded = true;
        }
      }
    });
    
    // Update player
    const newAirJumps = isGrounded ? 1 : player.airJumpsRemaining - airJumpsToConsume;
    
    updatePlayer({
      x: newX,
      y: newY,
      velocityX: newVelX,
      velocityY: newVelY,
      isGrounded,
      isAttacking: attackPressed,
      airJumpsRemaining: newAirJumps
    });
    
    // Attack collision with enemies
    if (attackPressed) {
      enemies.forEach(enemy => {
        const distance = Math.abs(player.x - enemy.x);
        if (distance < 2) {
          playHit();
          const newHealth = enemy.health - 20;
          if (newHealth <= 0) {
            removeEnemy(enemy.id);
            addScore(GAME_CONSTANTS.SCORE_VALUES.ENEMY_DEFEAT);
            playSuccess();
          } else {
            updateEnemy(enemy.id, { health: newHealth });
          }
        }
      });
    }
    
    // Enemy AI and movement
    enemies.forEach(enemy => {
      let newEnemyX = enemy.x + enemy.velocityX * delta;
      
      // Patrol behavior
      if (newEnemyX <= enemy.patrolStart || newEnemyX >= enemy.patrolEnd) {
        updateEnemy(enemy.id, {
          velocityX: -enemy.velocityX,
          facingRight: !enemy.facingRight
        });
        newEnemyX = enemy.x + (-enemy.velocityX) * delta;
      }
      
      updateEnemy(enemy.id, { x: newEnemyX });
      
      // Enemy collision with player
      const enemyBounds = {
        x: enemy.x - GAME_CONSTANTS.ENEMY_SIZE.width / 2,
        y: enemy.y - GAME_CONSTANTS.ENEMY_SIZE.height / 2,
        width: GAME_CONSTANTS.ENEMY_SIZE.width,
        height: GAME_CONSTANTS.ENEMY_SIZE.height
      };
      
      if (checkAABBCollision(playerBounds, enemyBounds) && !attackPressed) {
        const newHealth = player.health - 10;
        updatePlayer({ health: newHealth });
        playHit();
        
        if (newHealth <= 0) {
          setGameState("gameOver");
        }
      }
    });
    
    // Collectible collection
    collectibles.forEach(collectible => {
      if (!collectible.collected) {
        const collectibleBounds = {
          x: collectible.x - GAME_CONSTANTS.COLLECTIBLE_SIZE.width / 2,
          y: collectible.y - GAME_CONSTANTS.COLLECTIBLE_SIZE.height / 2,
          width: GAME_CONSTANTS.COLLECTIBLE_SIZE.width,
          height: GAME_CONSTANTS.COLLECTIBLE_SIZE.height
        };
        
        if (checkAABBCollision(playerBounds, collectibleBounds)) {
          collectItem(collectible.id);
          const points = collectible.type === 'pokeball' ? 
            GAME_CONSTANTS.SCORE_VALUES.POKEBALL : 
            GAME_CONSTANTS.SCORE_VALUES.BERRY;
          addScore(points);
          playSuccess();
        }
      }
    });
    
    // Camera follow player
    const targetCameraX = player.x;
    const currentCameraX = state.camera.position.x;
    const newCameraX = currentCameraX + (targetCameraX - currentCameraX) * 0.1;
    
    state.camera.position.x = newCameraX;
    updateCamera(newCameraX, 0);
    
    // Check if player fell off the world
    if (player.y < -10) {
      updatePlayer({ health: 0 });
      setGameState("gameOver");
    }
  });

  return (
    <group>
      {/* Render platforms */}
      {platforms.map((platform, index) => (
        <Platform
          key={index}
          position={[platform.x, platform.y, 0]}
          size={[platform.width, platform.height, 0.1]}
        />
      ))}
      
      {/* Render player */}
      <Player
        position={[player.x, player.y, 0]}
        facingRight={player.facingRight}
        isAttacking={player.isAttacking}
      />
      
      {/* Render enemies */}
      {enemies.map(enemy => (
        <Enemy
          key={enemy.id}
          position={[enemy.x, enemy.y, 0]}
          type={enemy.type}
          facingRight={enemy.facingRight}
          health={enemy.health}
        />
      ))}
      
      {/* Render collectibles */}
      {collectibles.map(collectible => (
        !collectible.collected && (
          <Collectible
            key={collectible.id}
            position={[collectible.x, collectible.y, 0]}
            type={collectible.type}
          />
        )
      ))}
    </group>
  );
}
