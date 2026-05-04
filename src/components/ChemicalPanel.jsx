function ChemicalPanel({ addChemical }) {
  const chemicals = ["HCl", "NaOH", "CuSO4"];

  return (
    <div style={{
      width: "20%",
      background: "#2c2c2c",
      color: "white",
      padding: "10px"
    }}>
      <h3>Chemicals</h3>
      {chemicals.map((chem) => (
        <button
          key={chem}
          onClick={() => addChemical(chem)}
          style={{ display: "block", margin: "5px 0" }}
        >
          {chem}
        </button>
      ))}
    </div>
  );
}

export default ChemicalPanel;