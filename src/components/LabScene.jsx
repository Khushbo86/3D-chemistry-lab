import { useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { checkReaction } from "../logic/reactionEngine";
import { useSpring, animated } from "@react-spring/three";

/* 🔥 Animated Bubble */
function Bubble({ position }) {
  const ref = useRef();

  useFrame(() => {
    if (ref.current) {
      ref.current.position.y += 0.01;
      if (ref.current.position.y > 1) {
        ref.current.position.y = 0;
      }
    }
  });

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.05, 16, 16]} />
      <meshStandardMaterial color="#f1f5f9" />
    </mesh>
  );
}

/* 🔥 Bubbles group */
function Bubbles({ active }) {
  if (!active) return null;

  return (
    <>
      {[...Array(8)].map((_, i) => (
        <Bubble
          key={i}
          position={[
            (Math.random() - 0.5) * 1,
            Math.random() * 0.5,
            (Math.random() - 0.5) * 1
          ]}
        />
      ))}
    </>
  );
}

function Beaker({ color }) {
  const { scaleY } = useSpring({
    scaleY: color ? 1 : 0.01,
    config: { tension: 120, friction: 14 }
  });

  return (
    <group>

      {/* 🔹 Glass */}
      <mesh castShadow>
        <cylinderGeometry args={[1, 1, 2, 32]} />
        <meshStandardMaterial
          color="#dbeafe"      // softer pastel glass
          transparent
          opacity={0.1}       // 🔥 reduced so liquid is visible
        />
      </mesh>

      {/* 🔹 Liquid */}
      {color && (
  <mesh position={[0, -0.4, 0]}>
    <cylinderGeometry args={[0.75, 0.75, 1.2, 32]} />
    <meshBasicMaterial color={color || "red"} />
  </mesh>
)}
    </group>
  );
}

/* 🔥 MAIN SCENE */
function LabScene({ selectedChemicals, setSelectedChemicals }) {
  const [liquidColor, setLiquidColor] = useState(null);
  const [resultText, setResultText] = useState("");

  const handleMix = () => {
    const result = checkReaction(selectedChemicals);

    if (result) {
      setResultText(
        `Products: ${result.products.join(", ")} (${result.type})`
      );
      setLiquidColor(result.color);
    } else {
      setResultText("No reaction occurred");
      setLiquidColor("#cbd5f5"); // soft gray-blue
    }
  };

  const handleReset = () => {
    setSelectedChemicals([]);
    setLiquidColor(null);
    setResultText("");
  };

  return (
    <div
      style={{
        width: "60%",
        height: "100vh",
        position: "relative",
        background: "linear-gradient(180deg, #f0f9ff, #e0f2fe)"
      }}
    >
      <Canvas camera={{ position: [0, 1.5, 5], fov: 50 }} shadows>
        
        {/* Lighting */}
        <ambientLight intensity={0.5} />
        <directionalLight
         position={[5, 10, 5]}
         intensity={0.8}
         castShadow
         shadow-mapSize-width={1024}
         shadow-mapSize-height={1024}
        />
        <pointLight position={[-5, 5, -5]} intensity={0.5} />

        {/* Table */}
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -1.2, 0]}
          receiveShadow
        >
          <planeGeometry args={[10, 10]} />
          <meshStandardMaterial color="#e2e8f0" />
        </mesh>

        {/* Beaker */}
        <Beaker color={liquidColor} />

        {/* Bubbles */}
        <Bubbles active={!!liquidColor} />

        <OrbitControls />
      </Canvas>

      {/* 🔥 UI PANEL */}
      <div
        style={{
          position: "absolute",
          top: "80px",
          left: "15px",
          background: "rgba(255,255,255,0.8)",
          padding: "15px",
          borderRadius: "12px",
          width: "220px",
          backdropFilter: "blur(10px)",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
        }}
      >
        <h4 style={{ color: "#1e293b" }}>Selected:</h4>

        {selectedChemicals.length === 0 ? (
          <p style={{ color: "#64748b" }}>None</p>
        ) : (
          selectedChemicals.map((chem, i) => (
            <p key={i} style={{ color: "#1e293b" }}>
              {chem}
            </p>
          ))
        )}

        {/* Buttons */}
        <button
          onClick={handleMix}
          style={{
            background: "#bae6fd",
            border: "none",
            padding: "8px 12px",
            borderRadius: "8px",
            cursor: "pointer",
            marginTop: "10px",
            fontWeight: "500"
          }}
        >
          Mix
        </button>

        <button
          onClick={handleReset}
          style={{
            background: "#fbcfe8",
            border: "none",
            padding: "8px 12px",
            borderRadius: "8px",
            cursor: "pointer",
            marginLeft: "8px",
            marginTop: "10px",
            fontWeight: "500"
          }}
        >
          Reset
        </button>

        <p style={{ marginTop: "10px", color: "#334155" }}>
          {resultText}
        </p>
      </div>
    </div>
  );
}

export default LabScene;