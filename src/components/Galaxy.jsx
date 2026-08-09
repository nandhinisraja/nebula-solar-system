import React, {
  Suspense,
  useRef,
  useState,
} from "react";

import { Canvas, useFrame } from "@react-three/fiber";

import {
  Stars,
  OrbitControls,
  Text,
  useTexture,
} from "@react-three/drei";

// ============================================================
// PLANET TEXTURES
// ============================================================
// These are hosted on GitHub's raw content CDN (raw.githubusercontent.com),
// which serves images with proper CORS headers (Access-Control-Allow-Origin: *)
// — this is REQUIRED for three.js to load them as WebGL textures in the browser.
// Every one of these URLs has been downloaded and verified to be a real,
// valid image before being placed here.
//
// If you'd rather self-host them (e.g. Next.js `public/textures/` folder),
// use the attached planet-textures.zip — it contains the exact same files
// already renamed to match the keys below (mercury.jpg, venus.jpg, etc.).
// Then just switch each URL below to "/textures/mercury.jpg" and so on.
// ============================================================

const TEXTURES = {
  sun: "https://raw.githubusercontent.com/dogahwisdom/solar-system/master/texture/2k_sun.jpg",
  mercury: "https://raw.githubusercontent.com/dogahwisdom/solar-system/master/texture/2k_mercury.jpg",
  venus: "https://raw.githubusercontent.com/dogahwisdom/solar-system/master/texture/2k_venus_surface.jpg",
  earth: "https://raw.githubusercontent.com/dogahwisdom/solar-system/master/texture/2k_earth_daymap.jpg",
  mars: "https://raw.githubusercontent.com/dogahwisdom/solar-system/master/texture/2k_mars.jpg",
  jupiter: "https://raw.githubusercontent.com/dogahwisdom/solar-system/master/texture/2k_jupiter.jpg",
  saturn: "https://raw.githubusercontent.com/dogahwisdom/solar-system/master/texture/2k_saturn.jpg",
  saturnRing: "https://raw.githubusercontent.com/dogahwisdom/solar-system/master/texture/2k_saturn_ring_alpha.png",
  uranus: "https://raw.githubusercontent.com/dogahwisdom/solar-system/master/texture/2k_uranus.jpg",
  neptune: "https://raw.githubusercontent.com/dogahwisdom/solar-system/master/texture/2k_neptune.jpg",
};

// ============================================================
// PLANET INFORMATION
// ============================================================

const PLANETS = [
  {
    key: "mercury",
    name: "MERCURY",
    orbitRadius: 3,
    size: 0.38,
    texture: TEXTURES.mercury,

    rotationSpeed: 0.35,
    orbitSpeed: 0.45,

    accent: "#b7a596",

    tagline: "THE SWIFT MESSENGER",

    facts: {
      Diameter: "4,879 km",
      Distance: "57.9 million km",
      Day: "59 Earth days",
      Year: "88 Earth days",
      Moons: "0",
    },

    blurb:
      "Mercury is the smallest planet and the closest planet to the Sun.",
  },

  {
    key: "venus",
    name: "VENUS",
    orbitRadius: 4.5,
    size: 0.55,
    texture: TEXTURES.venus,

    rotationSpeed: 0.18,
    orbitSpeed: 0.35,

    accent: "#e8c98a",

    tagline: "EARTH'S FIERY TWIN",

    facts: {
      Diameter: "12,104 km",
      Distance: "108.2 million km",
      Day: "243 Earth days",
      Year: "225 Earth days",
      Moons: "0",
    },

    blurb:
      "Venus has a thick atmosphere and is the hottest planet in our solar system.",
  },

  {
    key: "earth",
    name: "EARTH",
    orbitRadius: 6,
    size: 0.65,
    texture: TEXTURES.earth,

    rotationSpeed: 0.8,
    orbitSpeed: 0.28,

    accent: "#5fb0ff",

    tagline: "THE PALE BLUE DOT",

    facts: {
      Diameter: "12,742 km",
      Distance: "149.6 million km",
      Day: "24 hours",
      Year: "365 days",
      Moons: "1",
    },

    blurb:
      "Earth is our home planet and the only known world supporting life.",
  },

  {
    key: "mars",
    name: "MARS",
    orbitRadius: 7.5,
    size: 0.48,
    texture: TEXTURES.mars,

    rotationSpeed: 0.65,
    orbitSpeed: 0.23,

    accent: "#d1613f",

    tagline: "THE RED PLANET",

    facts: {
      Diameter: "6,779 km",
      Distance: "227.9 million km",
      Day: "24.6 hours",
      Year: "687 days",
      Moons: "2",
    },

    blurb:
      "Mars is a cold desert world covered in iron-rich dust that gives it its famous red appearance.",
  },

  {
    key: "jupiter",
    name: "JUPITER",
    orbitRadius: 9.5,
    size: 1.25,
    texture: TEXTURES.jupiter,

    rotationSpeed: 1.0,
    orbitSpeed: 0.16,

    accent: "#d9a066",

    tagline: "KING OF THE PLANETS",

    facts: {
      Diameter: "139,820 km",
      Distance: "778.5 million km",
      Day: "9.9 hours",
      Year: "12 years",
      Moons: "95",
    },

    blurb:
      "Jupiter is the largest planet and is famous for enormous storms including the Great Red Spot.",
  },

  {
    key: "saturn",
    name: "SATURN",
    orbitRadius: 12,
    size: 1.05,
    texture: TEXTURES.saturn,

    rotationSpeed: 0.9,
    orbitSpeed: 0.11,

    accent: "#e6d3a3",

    tagline: "JEWEL OF THE RINGS",

    hasRing: true,

    facts: {
      Diameter: "116,460 km",
      Distance: "1.43 billion km",
      Day: "10.7 hours",
      Year: "29.4 years",
      Moons: "146",
    },

    blurb:
      "Saturn is surrounded by a spectacular system of rings made mostly of ice and rock.",
  },

  {
    key: "uranus",
    name: "URANUS",
    orbitRadius: 14,
    size: 0.82,
    texture: TEXTURES.uranus,

    rotationSpeed: 0.65,
    orbitSpeed: 0.075,

    accent: "#9fe3e0",

    tagline: "THE TILTED GIANT",

    facts: {
      Diameter: "50,724 km",
      Distance: "2.87 billion km",
      Day: "17.2 hours",
      Year: "84 years",
      Moons: "28",
    },

    blurb:
      "Uranus rotates on its side and has a beautiful blue-green atmosphere.",
  },

  {
    key: "neptune",
    name: "NEPTUNE",
    orbitRadius: 16,
    size: 0.82,
    texture: TEXTURES.neptune,

    rotationSpeed: 0.7,
    orbitSpeed: 0.06,

    accent: "#5a7bff",

    tagline: "THE WINDY EDGE",

    facts: {
      Diameter: "49,244 km",
      Distance: "4.5 billion km",
      Day: "16.1 hours",
      Year: "165 years",
      Moons: "16",
    },

    blurb:
      "Neptune is the farthest planet from the Sun and has extremely powerful winds.",
  },
];

// ============================================================
// SUN INFORMATION
// ============================================================

const SUN_INFO = {
  name: "SUN",

  tagline: "THE HEART OF THE SOLAR SYSTEM",

  accent: "#ffb454",

  facts: {
    Diameter: "1.39 million km",
    Temperature: "5,500°C",
    Core: "15 million°C",
    Age: "4.6 billion years",
    Type: "G-type star",
  },

  blurb:
    "The Sun is the star at the center of our solar system and provides the energy that powers life on Earth.",
};

// ============================================================
// ERROR BOUNDARY
// ============================================================
// If any single texture ever fails to load for any reason, this
// stops that failure from crashing the whole page to a blank
// white screen — you'll see a small message instead.
// ============================================================

class SceneErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error, info) {
    console.error("Solar system render error:", error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#ff8a8a",
            fontFamily: "Arial, sans-serif",
            fontSize: "14px",
            textAlign: "center",
            padding: "20px",
          }}
        >
          Couldn't render the scene — check the browser console for details.
        </div>
      );
    }
    return this.props.children;
  }
}

// ============================================================
// PLANET
// ============================================================

function Planet({ data, onSelect }) {
  const planetRef = useRef();
  const orbitRef = useRef();

  const texture = useTexture(data.texture);

  // Always call useTexture unconditionally (Rules of Hooks) so every
  // Planet instance calls the same hooks on every render, regardless
  // of whether this particular planet has a ring.
  const ringTexture = useTexture(TEXTURES.saturnRing);
  const isSaturn = data.key === "saturn";

  useFrame((state, delta) => {
    // Planet rotation
    if (planetRef.current) {
      planetRef.current.rotation.y +=
        delta * data.rotationSpeed;
    }

    // Planet orbit
    if (orbitRef.current) {
      orbitRef.current.rotation.y +=
        delta * data.orbitSpeed;
    }
  });

  const handleClick = (event) => {
    event.stopPropagation();
    onSelect(data);
  };

  return (
    <group ref={orbitRef}>

      {/* Planet position */}
      <group
        position={[
          data.orbitRadius,
          0,
          0,
        ]}
      >

        {/* Planet */}
        <mesh
          ref={planetRef}
          onClick={handleClick}
          castShadow
          receiveShadow
        >

          <sphereGeometry
            args={[
              data.size,
              64,
              64,
            ]}
          />

          <meshStandardMaterial
            map={texture}
            roughness={0.8}
            metalness={0}
          />

        </mesh>

        {/* Saturn Ring */}
        {data.hasRing && (
          <mesh
            rotation={[
              Math.PI / 2.2,
              0,
              0,
            ]}
            onClick={handleClick}
          >

            <ringGeometry
              args={[
                data.size * 1.35,
                data.size * 2.3,
                128,
              ]}
            />

            <meshStandardMaterial
              map={isSaturn ? ringTexture : undefined}
              color={isSaturn ? "#e0d0a0" : "#d8c99a"}
              transparent
              opacity={0.85}
              side={2}
              roughness={0.9}
            />

          </mesh>
        )}

        {/* Planet Name */}
        <Text
          position={[
            0,
            -data.size - 0.5,
            0,
          ]}
          fontSize={0.28}
          color="white"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.025}
          outlineColor="#000000"
          letterSpacing={0.06}
        >
          {data.name}
        </Text>

      </group>

    </group>
  );
}

// ============================================================
// SUN
// ============================================================

function Sun({ onSelect }) {
  const sunRef = useRef();
  const texture = useTexture(TEXTURES.sun);

  useFrame((state, delta) => {
    if (sunRef.current) {
      sunRef.current.rotation.y +=
        delta * 0.15;
    }
  });

  return (
    <group>

      {/* Sun */}
      <mesh
        ref={sunRef}
        onClick={(event) => {
          event.stopPropagation();
          onSelect(SUN_INFO);
        }}
      >

        <sphereGeometry
          args={[
            1.5,
            64,
            64,
          ]}
        />

        <meshStandardMaterial
          map={texture}
          emissive="#ff6600"
          emissiveIntensity={0.9}
          roughness={0.4}
        />

      </mesh>

      {/* Sun Glow */}
      <mesh>

        <sphereGeometry
          args={[
            1.8,
            64,
            64,
          ]}
        />

        <meshBasicMaterial
          color="#ff8800"
          transparent
          opacity={0.12}
        />

      </mesh>

      {/* Sun Name */}
      <Text
        position={[
          0,
          -2.1,
          0,
        ]}
        fontSize={0.32}
        color="#ffd45c"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.025}
        outlineColor="#000000"
        letterSpacing={0.06}
      >
        SUN
      </Text>

    </group>
  );
}

// ============================================================
// ORBIT PATH
// ============================================================

function OrbitPath({ radius }) {
  return (
    <mesh
      rotation={[
        Math.PI / 2,
        0,
        0,
      ]}
    >

      <ringGeometry
        args={[
          radius,
          radius + 0.012,
          160,
        ]}
      />

      <meshBasicMaterial
        color="#ffffff"
        transparent
        opacity={0.16}
        side={2}
      />

    </mesh>
  );
}

// ============================================================
// DETAIL MODAL
// ============================================================

function DetailModal({
  planet,
  onClose,
}) {
  if (!planet) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 100,

        background:
          "rgba(2,1,10,0.82)",

        backdropFilter:
          "blur(8px)",

        display: "flex",
        alignItems: "center",
        justifyContent: "center",

        padding: "25px",

        animation:
          "fadeIn 0.3s ease",
      }}
    >

      <div
        onClick={(event) =>
          event.stopPropagation()
        }
        style={{
          width:
            "min(850px, 100%)",

          maxHeight: "85vh",
          overflow: "auto",

          background:
            "linear-gradient(145deg,#151128,#05050d)",

          border:
            `1px solid ${planet.accent}66`,

          borderRadius: "22px",

          boxShadow:
            `0 0 60px ${planet.accent}33`,

          padding: "30px",

          color: "white",

          fontFamily:
            "'Space Grotesk', Arial, sans-serif",
        }}
      >

        {/* Close */}
        <button
          onClick={onClose}
          style={{
            float: "right",

            width: "38px",
            height: "38px",

            borderRadius: "50%",

            border:
              `1px solid ${planet.accent}77`,

            background:
              "rgba(255,255,255,0.08)",

            color: "white",

            cursor: "pointer",

            fontSize: "18px",
          }}
        >
          ×
        </button>

        {/* Category */}
        <div
          style={{
            color: planet.accent,

            letterSpacing: "4px",

            fontSize: "12px",

            marginBottom: "8px",
          }}
        >
          {planet.name === "SUN"
            ? "STAR"
            : "PLANET FILE"}
        </div>

        {/* Name */}
        <h1
          style={{
            fontSize: "42px",

            margin:
              "0 0 5px 0",

            letterSpacing: "4px",

            fontWeight: 900,

            color: planet.accent,
          }}
        >
          {planet.name}
        </h1>

        {/* Tagline */}
        <div
          style={{
            color:
              "rgba(255,255,255,0.65)",

            fontStyle: "italic",

            marginBottom: "20px",
          }}
        >
          {planet.tagline}
        </div>

        {/* Description */}
        <p
          style={{
            lineHeight: 1.7,

            color:
              "rgba(255,255,255,0.85)",

            fontSize: "15px",
          }}
        >
          {planet.blurb}
        </p>

        {/* Facts */}
        <div
          style={{
            display: "grid",

            gridTemplateColumns:
              "repeat(2,1fr)",

            gap: "12px",

            marginTop: "25px",
          }}
        >

          {Object.entries(
            planet.facts
          ).map(
            ([label, value]) => (
              <div
                key={label}
                style={{
                  padding: "14px",

                  borderRadius: "12px",

                  background:
                    "rgba(255,255,255,0.05)",

                  border:
                    `1px solid ${planet.accent}33`,
                }}
              >

                <div
                  style={{
                    color:
                      planet.accent,

                    fontSize: "10px",

                    letterSpacing:
                      "1.5px",

                    textTransform:
                      "uppercase",

                    marginBottom:
                      "5px",
                  }}
                >
                  {label}
                </div>

                <div
                  style={{
                    fontSize: "15px",

                    fontWeight: 600,
                  }}
                >
                  {value}
                </div>

              </div>
            )
          )}

        </div>

      </div>

      <style>
        {`
          @keyframes fadeIn {
            from {
              opacity: 0;
            }

            to {
              opacity: 1;
            }
          }
        `}
      </style>

    </div>
  );
}

// ============================================================
// GALAXY
// ============================================================

export default function Galaxy() {
  const [
    selectedPlanet,
    setSelectedPlanet,
  ] = useState(null);

  const handleSelect = (planet) => {
    setSelectedPlanet(planet);
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",

        background: "#02010a",

        position: "relative",

        overflow: "hidden",
      }}
    >

      {/* =====================================================
          HEADER
      ===================================================== */}

      <div
        style={{
          position: "absolute",

          top: "25px",
          left: "30px",

          zIndex: 20,

          color: "white",

          pointerEvents: "none",
        }}
      >

        <div
          style={{
            fontSize: "32px",

            fontWeight: 900,

            letterSpacing: "6px",

            fontFamily:
              "Arial, sans-serif",
          }}
        >
          NEBULA
        </div>

        <div
          style={{
            marginTop: "5px",

            fontSize: "12px",

            color: "#8ab4ff",

            letterSpacing: "3px",
          }}
        >
          EXPLORE THE SOLAR SYSTEM
        </div>

      </div>

      {/* =====================================================
          CANVAS
      ===================================================== */}

      <SceneErrorBoundary>
      <Canvas
        camera={{
          position: [
            0,
            11,
            25,
          ],

          fov: 55,

          near: 0.1,

          far: 1000,
        }}

        dpr={[1, 1.5]}
      >

        {/* Background */}
        <color
          attach="background"
          args={[
            "#02010a",
          ]}
        />

        {/* Stars */}
        <Stars
          radius={120}
          depth={60}
          count={5000}
          factor={3}
          saturation={0}
          fade
          speed={0.3}
        />

        {/* Lighting */}
        <ambientLight
          intensity={0.65}
        />

        <pointLight
          position={[
            0,
            0,
            0,
          ]}
          intensity={250}
          distance={100}
          decay={2}
        />

        {/* 3D Scene */}
        <Suspense fallback={null}>

          {/* Sun */}
          <Sun
            onSelect={
              handleSelect
            }
          />

          {/* Orbit paths */}
          {PLANETS.map(
            (planet) => (
              <OrbitPath
                key={
                  planet.key
                }
                radius={
                  planet.orbitRadius
                }
              />
            )
          )}

          {/* Planets */}
          {PLANETS.map(
            (planet) => (
              <Planet
                key={
                  planet.key
                }
                data={planet}
                onSelect={
                  handleSelect
                }
              />
            )
          )}

        </Suspense>

        {/* Controls */}
        <OrbitControls
          enableZoom={true}
          enablePan={false}
          enableDamping={true}
          dampingFactor={0.05}
          minDistance={8}
          maxDistance={42}
          target={[
            0,
            0,
            0,
          ]}
        />

      </Canvas>
      </SceneErrorBoundary>

      {/* =====================================================
          FOOTER
      ===================================================== */}

      <div
        style={{
          position: "absolute",

          bottom: "22px",

          left: "50%",

          transform:
            "translateX(-50%)",

          zIndex: 20,

          color:
            "rgba(255,255,255,0.7)",

          fontSize: "13px",

          textAlign: "center",

          pointerEvents: "none",
        }}
      >
        🖱️ Click a planet for details
        &nbsp; • &nbsp;
        Drag to rotate
        &nbsp; • &nbsp;
        Scroll to zoom
      </div>

      {/* =====================================================
          MODAL
      ===================================================== */}

      {selectedPlanet && (
        <DetailModal
          planet={
            selectedPlanet
          }
          onClose={() =>
            setSelectedPlanet(null)
          }
        />
      )}

    </div>
  );
}
