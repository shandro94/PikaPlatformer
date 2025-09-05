import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Mesh } from "three";
import { GAME_CONSTANTS } from "../../lib/constants";

interface PlayerProps {
  position: [number, number, number];
  facingRight: boolean;
  isAttacking: boolean;
}

export default function Player({ position, facingRight, isAttacking }: PlayerProps) {
  const meshRef = useRef<Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      // Simple attack animation
      if (isAttacking) {
        meshRef.current.scale.x = facingRight ? 1.2 : -1.2;
        meshRef.current.scale.y = 1.1;
      } else {
        meshRef.current.scale.x = facingRight ? 1 : -1;
        meshRef.current.scale.y = 1;
      }
      
      // Simple idle animation
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 3) * 0.1;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <planeGeometry args={[GAME_CONSTANTS.PLAYER_SIZE.width, GAME_CONSTANTS.PLAYER_SIZE.height]} />
      <meshBasicMaterial color={GAME_CONSTANTS.COLORS.PIKACHU_YELLOW} />
      
      {/* Simple face */}
      <mesh position={[0, 0.2, 0.01]}>
        <planeGeometry args={[0.3, 0.1]} />
        <meshBasicMaterial color="black" />
      </mesh>
      
      {/* Ears */}
      <mesh position={[-0.3, 0.6, 0.01]}>
        <planeGeometry args={[0.2, 0.4]} />
        <meshBasicMaterial color={GAME_CONSTANTS.COLORS.PIKACHU_YELLOW} />
      </mesh>
      <mesh position={[0.3, 0.6, 0.01]}>
        <planeGeometry args={[0.2, 0.4]} />
        <meshBasicMaterial color={GAME_CONSTANTS.COLORS.PIKACHU_YELLOW} />
      </mesh>
      
      {/* Ear tips */}
      <mesh position={[-0.3, 0.7, 0.02]}>
        <planeGeometry args={[0.1, 0.1]} />
        <meshBasicMaterial color="black" />
      </mesh>
      <mesh position={[0.3, 0.7, 0.02]}>
        <planeGeometry args={[0.1, 0.1]} />
        <meshBasicMaterial color="black" />
      </mesh>
      
      {/* Cheeks */}
      <mesh position={[-0.4, 0.1, 0.01]}>
        <planeGeometry args={[0.15, 0.15]} />
        <meshBasicMaterial color={GAME_CONSTANTS.COLORS.POKEBALL_RED} />
      </mesh>
      <mesh position={[0.4, 0.1, 0.01]}>
        <planeGeometry args={[0.15, 0.15]} />
        <meshBasicMaterial color={GAME_CONSTANTS.COLORS.POKEBALL_RED} />
      </mesh>
    </mesh>
  );
}
