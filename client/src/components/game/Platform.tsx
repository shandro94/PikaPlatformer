import { useTexture } from "@react-three/drei";

interface PlatformProps {
  position: [number, number, number];
  size: [number, number, number];
}

export default function Platform({ position, size }: PlatformProps) {
  const grassTexture = useTexture("/textures/grass.png");
  
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshBasicMaterial map={grassTexture} />
    </mesh>
  );
}
