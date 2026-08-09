import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";

export default function Jupiter() {
  const jupiterRef = useRef();

  const jupiterTexture = useTexture(
    "https://threejs.org/examples/textures/planets/jupiter.jpg"
  );

  useFrame((state, delta) => {
    if (jupiterRef.current) {
      jupiterRef.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <mesh
      ref={jupiterRef}
      position={[4, 1, -5]}
    >
      <sphereGeometry args={[1.7, 64, 64]} />

      <meshStandardMaterial
        map={jupiterTexture}
        roughness={0.8}
      />
    </mesh>
  );
}