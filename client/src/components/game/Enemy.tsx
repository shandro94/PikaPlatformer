import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Mesh } from "three";
import { GAME_CONSTANTS } from "../../lib/constants";

interface EnemyProps {
  position: [number, number, number];
  type: string;
  facingRight: boolean;
  health: number;
}

export default function Enemy({ position, type, facingRight, health }: EnemyProps) {
  const meshRef = useRef<Mesh>(null);
  
  const getColorByType = (enemyType: string) => {
    switch (enemyType) {
      case 'squirtle': return '#6493EA';
      case 'charmander': return '#F08030';
      case 'bulbasaur': return '#78C850';
      default: return '#68A090';
    }
  };
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.scale.x = facingRight ? 1 : -1;
      
      // Simple movement animation
      meshRef.current.position.y += Math.sin(state.clock.elapsedTime * 5) * 0.01;
      
      // Flash red when damaged
      const healthPercent = health / 50;
      if (healthPercent < 0.5) {
        meshRef.current.material.color.lerp({ r: 1, g: 0, b: 0 } as any, 0.1);
      }
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <planeGeometry args={[GAME_CONSTANTS.ENEMY_SIZE.width, GAME_CONSTANTS.ENEMY_SIZE.height]} />
      <meshBasicMaterial color={getColorByType(type)} />
      
      {/* Simple face */}
      <mesh position={[0, 0.1, 0.01]}>
        <planeGeometry args={[0.2, 0.05]} />
        <meshBasicMaterial color="black" />
      </mesh>
      
      {/* Health bar */}
      <mesh position={[0, 0.8, 0.01]}>
        <planeGeometry args={[0.8, 0.1]} />
        <meshBasicMaterial color="red" />
      </mesh>
      <mesh position={[0, 0.8, 0.02]}>
        <planeGeometry args={[0.8 * (health / 50), 0.1]} />
        <meshBasicMaterial color="green" />
      </mesh>
    </mesh>
  );
}
