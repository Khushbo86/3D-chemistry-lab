import { useState } from "react";
import EquipmentPanel from "./components/EquipmentPanel";
import ChemicalPanel from "./components/ChemicalPanel";
import LabScene from "./components/LabScene";

function App() {
  const [selectedChemicals, setSelectedChemicals] = useState([]);

  const addChemical = (chemical) => {
    setSelectedChemicals((prev) =>
      prev.includes(chemical) ? prev : [...prev, chemical]
    );
  };

  return (
    <div style={{
  height: "100vh",
  background: "linear-gradient(180deg, #fdfbff, #f0f9ff)",
  color: "#1e293b"
}}>
      {/* 🔥 TOP BAR (PASTEL VERSION) */}
<div style={{
  position: "absolute",
  top: "10px",
  left: "50%",
  transform: "translateX(-50%)",

  background: "rgba(255,255,255,0.7)",   // ✅ pastel glass
  color: "#1e293b",                     // ✅ dark text
  backdropFilter: "blur(12px)",         // ✅ glass effect
  boxShadow: "0 6px 20px rgba(0,0,0,0.1)",

  padding: "12px 25px",
  borderRadius: "30px",
  display: "flex",
  gap: "25px",
  zIndex: 10
}}>
        <span style={{ opacity: 0.7 }}>Procedure</span>
        <span style={{ color: "#38bdf8", fontWeight: "600" }}>Experiment</span>
        <span style={{ opacity: 0.7 }}>Observation</span>
        <span style={{ opacity: 0.7 }}>VIVA</span>
      </div>

      {/* 🔥 MAIN LAYOUT */}
      <div style={{ display: "flex", height: "100%" }}>
        <EquipmentPanel />

        <LabScene
          selectedChemicals={selectedChemicals}
          setSelectedChemicals={setSelectedChemicals}
        />

        <ChemicalPanel addChemical={addChemical} />
      </div>

    </div>
  );
}

export default App;