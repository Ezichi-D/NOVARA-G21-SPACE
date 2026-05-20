function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "20px 10%",
      position: "fixed",
      width: "100%",
      background: "#050b1e"
    }}>
      <h2>G21 SPACE</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <a href="#planets">Planets</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;