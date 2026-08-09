import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";

export default function Saturn() {
  const saturnRef = useRef();

  const saturnTexture = useTexture(
    "https://threejs.org/examples/textures/planets/saturn.jpg"
  );

  useFrame((state, delta) => {
    if (saturnRef.current) {
      saturnRef.current.rotation.y += delta * 0.1;
    }
  });

  return (
    <group position={[0, 2, -6]}>

      {/* Saturn */}
      <mesh ref={saturnRef}>

        <sphereGeometry args={[1.2, 64, 64]} />

        <meshStandardMaterial
          map={saturnTexture}
          roughness={0.8}
        />

      </mesh>

      {/* Saturn Ring */}
      <mesh rotation={[Math.PI / 2.5, 0, 0]}>

        <ringGeometry
          args={[1.6, 2.4, 128]}
        />

        <meshStandardMaterial
          color="#c9a86a"
          transparent
          opacity={0.8}
          side={2}
        />

      </mesh>

    </group>
  );
}