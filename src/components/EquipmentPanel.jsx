function EquipmentPanel() {
  return (
    <div style={{
      width: "18%",
      background: "#020617",
      padding: "20px",
      borderRight: "1px solid #1e293b",
      display: "flex",
      flexDirection: "column",
      gap: "15px"
    }}>
      <h3 style={{
        marginBottom: "10px",
        fontWeight: "600",
        color: "#e2e8f0"
      }}>
        Equipment
      </h3>

      {/* Beaker */}
      <div
        style={{
          background: "linear-gradient(145deg, #1e293b, #0f172a)",
          padding: "15px",
          borderRadius: "12px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.4)",
          cursor: "pointer",
          transition: "all 0.2s ease"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.05)";
          e.currentTarget.style.background = "#334155";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.background = "linear-gradient(145deg, #1e293b, #0f172a)";
        }}
      >
        🧪 <span style={{ marginLeft: "8px" }}>Beaker</span>
      </div>

      {/* Burner */}
      <div
        style={{
          background: "linear-gradient(145deg, #1e293b, #0f172a)",
          padding: "15px",
          borderRadius: "12px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.4)",
          cursor: "pointer",
          transition: "all 0.2s ease"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.05)";
          e.currentTarget.style.background = "#334155";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.background = "linear-gradient(145deg, #1e293b, #0f172a)";
        }}
      >
        🔥 <span style={{ marginLeft: "8px" }}>Burner</span>
      </div>
    </div>
  );
}
export default EquipmentPanel;