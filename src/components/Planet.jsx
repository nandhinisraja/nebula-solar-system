import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";

export default function Planet() {
  const planetRef = useRef();

  const earthTexture = useTexture(
    "https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg"
  );

  useFrame((state, delta) => {
    if (planetRef.current) {
      planetRef.current.rotation.y += delta * 0.15;
    }
  });

  return (
    <mesh ref={planetRef}>
      <sphereGeometry args={[1.5, 64, 64]} />

      <meshStandardMaterial
  map={earthTexture}
  roughness={0.5}
  metalness={0}
  color="#4da6ff"
/>
    </mesh>
  );
}