import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";

export default function Mars() {
  const marsRef = useRef();

  const marsTexture = useTexture(
    "https://threejs.org/examples/textures/planets/mars_1k_color.jpg"
  );

  useFrame((state, delta) => {
    if (marsRef.current) {
      marsRef.current.rotation.y += delta * 0.12;
    }
  });

  return (
    <mesh
      ref={marsRef}
      position={[-4, 0, -2]}
    >
      <sphereGeometry args={[0.9, 64, 64]} />

      <meshStandardMaterial
        map={marsTexture}
        roughness={0.9}
        metalness={0}
      />
    </mesh>
  );
}