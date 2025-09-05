import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Mesh } from "three";
import { GAME_CONSTANTS } from "../../lib/constants";

interface CollectibleProps {
  position: [number, number, number];
  type: string;
}

export default function Collectible({ position, type }: CollectibleProps) {
  const meshRef = useRef<Mesh>(null);
  
  const getColor = () => {
    return type === 'pokeball' ? GAME_CONSTANTS.COLORS.POKEBALL_RED : '#FF69B4';
  };
  
  useFrame((state) => {
    if (meshRef.current) {
      // Floating animation
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 3) * 0.2;
      meshRef.current.rotation.z = state.clock.elapsedTime * 2;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <planeGeometry args={[GAME_CONSTANTS.COLLECTIBLE_SIZE.width, GAME_CONSTANTS.COLLECTIBLE_SIZE.height]} />
      <meshBasicMaterial color={getColor()} />
      
      {type === 'pokeball' && (
        <>
          <mesh position={[0, 0, 0.01]}>
            <planeGeometry args={[0.5, 0.05]} />
            <meshBasicMaterial color="black" />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
            <planeGeometry args={[0.1, 0.1]} />
            <meshBasicMaterial color="white" />
          </mesh>
        </>
      )}
    </mesh>
  );
}
