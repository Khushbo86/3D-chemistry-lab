import { useState } from "react";
import EquipmentPanel from "./components/EquipmentPanel";
import ChemicalPanel from "./components/ChemicalPanel";
import LabScene from "./components/LabScene";

function App() {
  const [selectedChemicals, setSelectedChemicals] = useState([]);

  const addChemical = (chemical) => {
    setSelectedChemicals((prev) => [...prev, chemical]);
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <EquipmentPanel />
      <LabScene selectedChemicals={selectedChemicals} />
      <ChemicalPanel addChemical={addChemical} />
    </div>
  );
}

export default App;