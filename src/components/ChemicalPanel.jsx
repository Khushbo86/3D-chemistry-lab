function ChemicalPanel({ addChemical }) {
  const chemicals = [
    { name: "HCl", color: "#a5d8ff" },   // pastel blue
    { name: "NaOH", color: "#b2f2bb" },  // pastel green
    { name: "CuSO4", color: "#d0bfff" }  // pastel purple
  ];

  return (
    <div style={{
      width: "22%",
      padding: "20px",
      background: "#f8fafc",
      borderLeft: "1px solid #e2e8f0"
    }}>
      <h3 style={{ marginBottom: "20px", color: "#1e293b" }}>
        Chemicals
      </h3>

      {chemicals.map((chem) => (
        <div
          key={chem.name}
          onClick={() => addChemical(chem.name)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",

            background: "#ffffff",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            border: "1px solid #e2e8f0",

            padding: "12px",
            borderRadius: "12px",
            marginBottom: "12px",
            cursor: "pointer",
            transition: "all 0.2s ease"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.03)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          {/* Color indicator */}
          <div style={{
            width: "10px",
            height: "40px",
            background: chem.color,
            borderRadius: "5px"
          }} />

          {/* Name */}
          <span style={{ color: "#1e293b", fontWeight: "500" }}>
            {chem.name}
          </span>
        </div>
      ))}
    </div>
  );
}

export default ChemicalPanel;