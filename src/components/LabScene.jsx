import { checkReaction } from "../logic/reactionEngine";

function LabScene({ selectedChemicals }) {
  const handleMix = () => {
    const result = checkReaction(selectedChemicals);

    if (result) {
      alert(
        `Reaction Occurred!\nProducts: ${result.products.join(", ")}\n${result.description}`
      );
    } else {
      alert("No reaction or invalid combination");
    }
  };

  return (
    <div style={{
      width: "60%",
      background: "#f4f4f4",
      padding: "20px"
    }}>
      <h2>Lab Area</h2>

      <h3>Selected Chemicals:</h3>
      {selectedChemicals.length === 0 ? (
        <p>No chemicals selected</p>
      ) : (
        <ul>
          {selectedChemicals.map((chem, index) => (
            <li key={index}>{chem}</li>
          ))}
        </ul>
      )}

      <button onClick={handleMix}>Mix</button>
    </div>
  );
}

export default LabScene;